// Usage: npm run create-component ComponentName
//        npm run create-component home/ComponentName
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const input = process.argv[2];

if (!input) {
  console.error("Usage: npm run create-component ComponentName");
  process.exit(1);
}

const folders = input.split("/");
const name = folders.pop();

if (
  !/^[A-Z][A-Za-z0-9]*$/.test(name) ||
  !folders.every((folder) => /^[a-z][a-z0-9-]*$/.test(folder))
) {
  console.error(
    `"${input}" isn't a valid name. Use a name like TitleCard or home/TitleCard.`,
  );
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..");
const directory = path.join("src", "components", ...folders, name);

if (existsSync(path.join(root, directory))) {
  console.error(`${directory} already exists. Nothing was changed.`);
  process.exit(1);
}

const component = `import styles from "./${name}.module.scss";

export const ${name} = () => {
  return <div></div>;
};
`;

mkdirSync(path.join(root, directory), { recursive: true });
writeFileSync(path.join(root, directory, `${name}.tsx`), component);
writeFileSync(path.join(root, directory, `${name}.module.scss`), "");

console.log(`Created ${directory}`);
