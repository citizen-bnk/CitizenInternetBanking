import type {Account} from './types';

export const accountTypeLabel = (type: string) => ({CURRENT:'Cheque',SAVINGS:'Savings',FIXED_DEPOSIT:'Fixed deposit',CRYPTO:'Crypto sandbox'}[type] || type);
export function accountDetails(account: Pick<Account,'name'|'type'|'number'|'currency'>, holder: string) {
  return ['Citizen Bank',`Account holder: ${holder}`,`Account: ${account.name}`,`Account type: ${accountTypeLabel(account.type)}`,`Account number: ${account.number}`,`Currency: ${account.currency}`,'','Pre-licensing test account — fictional funds only. Do not send real money to this account.',...(account.type==='CRYPTO'?['This is a crypto sandbox account, not a blockchain wallet address.']:[])].join('\n');
}
export function accountEmailLink(text:string) {
  return `mailto:?subject=${encodeURIComponent('My Citizen banking details')}&body=${encodeURIComponent(text)}`;
}
