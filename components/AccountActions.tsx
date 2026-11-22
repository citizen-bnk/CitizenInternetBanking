'use client';
import {useId,useRef,useState} from 'react';
import Icon from './Icon';
import type {Account} from '@/lib/types';
import {accountDetails,accountEmailLink} from '@/lib/account-sharing';

export default function AccountActions({account,holder}:{account:Account;holder:string}) {
 const dialog=useRef<HTMLDialogElement>(null),textArea=useRef<HTMLTextAreaElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const titleId=useId(),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
 const text=accountDetails(account,holder);
 const close=()=>{dialog.current?.close();trigger.current?.focus();};
 async function copy(){
  try{await navigator.clipboard.writeText(text);setMessage('Banking details copied.');}
  catch{textArea.current?.focus();textArea.current?.select();setMessage('Copy is unavailable. Your details are selected; use your device’s Copy option.');}
 }
 async function share(){
  if(!navigator.share){setMessage('Device sharing is unavailable in this browser. Choose Copy or Email instead.');return;}
  setBusy(true);setMessage('');
  try{await navigator.share({title:'My Citizen banking details',text});setMessage('Sharing completed.');}
  catch(error){if(!(error instanceof DOMException&&error.name==='AbortError'))setMessage('Sharing could not open. Try Copy or Email instead.');}
  finally{setBusy(false);}
 }
 return <>
  <button ref={trigger} type="button" className="icon-btn account-more" aria-label={`Account options for ${account.name} ending ${account.last4}`} aria-haspopup="dialog" onClick={e=>{e.preventDefault();e.stopPropagation();setMessage('');dialog.current?.showModal();}}><Icon name="more"/></button>
  <dialog ref={dialog} className="account-share-dialog" aria-labelledby={titleId} onClick={e=>{e.stopPropagation();if(e.target===dialog.current)close();}} onCancel={e=>e.stopPropagation()}>
   <div className="panel-head"><h2 id={titleId}>Share banking details</h2><button type="button" className="icon-btn" aria-label="Close banking details" onClick={close}><Icon name="x"/></button></div>
   <p className="muted">{account.name}</p>
   <textarea ref={textArea} className="input account-share-text" aria-label="Banking details to share" readOnly value={text}/>
   <div className="account-share-actions">
    <button type="button" className="btn secondary" onClick={()=>void copy()}><Icon name="copy"/>Copy</button>
    <a className="btn secondary" href={accountEmailLink(text)} onClick={()=>setMessage('Your email app will open. Choose a recipient, review and send.')}><Icon name="mail"/>Email</a>
    <button type="button" className="btn" disabled={busy} onClick={()=>void share()}><Icon name="share"/>Share</button>
   </div>
   <p role="status" aria-live="polite" className="account-share-status">{message}</p>
  </dialog>
 </>;
}
