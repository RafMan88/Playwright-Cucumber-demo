module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: ["src/hooks/**/*.ts", "src/steps/**/*.ts"],
    paths: ["src/features/**/*.feature"],
    format: ["progress", "html:reports/cucumber-report.html"],
    publishQuiet: true
  }
};
