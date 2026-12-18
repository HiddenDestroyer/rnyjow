// free signals: https://194-242-56-10.sslip.io/m/gh
export default {
  moduleFileExtensions: ["js", "json", "ts"],
  rootDir: ".",
  testRegex: "test/(?!integration/).*\\.spec\\.ts$",
  transform: { "^.+\\.(t|j)s$": "ts-jest" }
};
