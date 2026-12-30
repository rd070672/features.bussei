export const faraday=96485.33212
export const chargePerKg=(z,molarMass)=>z*faraday/(3.6*molarMass)
export const constants={
  atomic:['CIAAW · Abridged Standard Atomic Weights 2024','https://ciaaw.org/abridged-atomic-weights.htm'],
  codata:['CODATA · J. Phys. Chem. Ref. Data 54 (2025), 033105, Faraday constant','https://doi.org/10.1063/5.0279860']
}
