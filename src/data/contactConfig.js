// Web3Forms access keys are public form identifiers, not Gmail credentials.
// Keep the recipient's key in source so deployments work without local env files.
const defaultAccessKey = "d05f38bd-50ae-489d-bbfa-4bba7668cb2c";
const configuredAccessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY?.trim();

export const contactAccessKey =
  configuredAccessKey && configuredAccessKey !== "your_web3forms_access_key_here"
    ? configuredAccessKey
    : defaultAccessKey;
