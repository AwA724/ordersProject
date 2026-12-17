import YAML from "yamljs";
import path from "path";

const userSwaggerSpec = YAML.load(
    path.resolve(process.cwd(), "docs", "OpenApi.yaml")
);

export default userSwaggerSpec;
