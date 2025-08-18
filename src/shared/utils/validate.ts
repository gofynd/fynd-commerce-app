export function checkIfNumber(value: string) {
  const numberPattern = /^[0-9]+$/;
  return numberPattern.test(value);
}

export function validatePasswordField(value: string) {
  const passwordPattern =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[`~!@#$%^&*()\-_=+[{\]}\\|;:'",<.>/?€£¥₹§±])[A-Za-z\d`~!@#$%^&*()\-_=+[{\]}\\|;:'",<.>/?€£¥₹§±]{8,}$/;
  return passwordPattern.test(value);
}

export function validateName(name: string) {
  const regexp = /^[a-zA-Z0-9-_'. ]+$/;
  return regexp.test(String(name).toLowerCase().trim());
}

export function validateEmailField(value: string) {
  const emailPattern =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return emailPattern.test(value);
}
