// Docusaurus plugin: reads marketplace/*.yml, validates against the schema,
// exposes listings as global data for /marketplace, creates one route per
// listing, and writes marketplace/index.json into the build for other tools
// (e.g. WintEHR's sync-modules.py) to consume.
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const Ajv = require('ajv/dist/2020');
const addFormats = require('ajv-formats');

module.exports = function marketplacePlugin(context) {
  const dir = path.join(context.siteDir, 'marketplace');
  return {
    name: 'excite-marketplace',

    getPathsToWatch() {
      return [path.join(dir, '*.yml'), path.join(dir, 'schema.json')];
    },

    async loadContent() {
      const schema = JSON.parse(fs.readFileSync(path.join(dir, 'schema.json'), 'utf8'));
      const ajv = new Ajv({ allErrors: true, strict: false });
      addFormats(ajv);
      const validate = ajv.compile(schema);
      const listings = [];
      for (const file of fs.readdirSync(dir).filter((f) => /\.ya?ml$/.test(f)).sort()) {
        const id = file.replace(/\.ya?ml$/, '');
        const data = yaml.load(fs.readFileSync(path.join(dir, file), 'utf8'), { schema: yaml.JSON_SCHEMA });
        if (!validate(data)) {
          throw new Error(`marketplace/${file}: ${ajv.errorsText(validate.errors)}`);
        }
        listings.push({ id, ...data, archived: !!data.archived });
      }
      // Newest first, archived last.
      listings.sort((a, b) => (a.archived - b.archived) || String(b.added || '').localeCompare(String(a.added || '')));
      return { listings, schemaVersion: schema.$id };
    },

    async contentLoaded({ content, actions }) {
      const { setGlobalData, createData, addRoute } = actions;
      setGlobalData(content);
      for (const listing of content.listings) {
        const dataPath = await createData(`listing-${listing.id}.json`, JSON.stringify(listing));
        addRoute({
          path: `/marketplace/${listing.id}`,
          component: '@site/src/components/MarketplaceListing',
          exact: true,
          modules: { listing: dataPath },
        });
      }
    },

    async postBuild({ content, outDir }) {
      const out = path.join(outDir, 'marketplace', 'index.json');
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, JSON.stringify({ generated: new Date().toISOString(), schema: content.schemaVersion, listings: content.listings }, null, 2));
    },
  };
};
