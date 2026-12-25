const $=s=>document.querySelector(s),field=$('#key'),select=$('#provider'),out=$('output')
const providers={
 openai:{info:'OpenAI API usage is billed separately from ChatGPT.',url:'https://platform.openai.com/api-keys',valid:k=>k.startsWith('sk-')&&!k.startsWith('sk-ant-')},
 claude:{info:'Use an Anthropic API key. Claude subscriptions do not include API usage.',url:'https://platform.claude.com/settings/keys',valid:k=>k.startsWith('sk-ant-')},
 gemini:{info:'For adults 18+ only. Google may use free-tier prompts to improve its products.',url:'https://aistudio.google.com/apikey',valid:k=>!k.startsWith('sk-')}
}
async function show(init=false){
 field.value=''
 select.disabled=true
 const data=await chrome.storage.session.get(['provider',...Object.keys(providers)])
 if(init)select.value=data.provider||'openai'
 const id=select.value
 field.placeholder=data[id]?'Saved · leave blank to reuse':'Paste your API key'
 $('#info').textContent=providers[id].info
 $('a').href=providers[id].url
 out.textContent=data[id]?(data.provider===id?'Active for this session.':'Saved. Select Save and use to switch.'):'No key saved for this provider.'
 select.disabled=false
}
select.onchange=()=>show()
$('form').onsubmit=async e=>{
 e.preventDefault()
 if(select.disabled)return
 const id=select.value,key=field.value.trim()||(await chrome.storage.session.get(id))[id]
 if(!key||/\s/.test(key)||key.length<16||!providers[id].valid(key)){
  out.textContent='Check the key and selected provider.'
  return
 }
 await chrome.storage.session.set({provider:id,[id]:key})
 await show()
 out.textContent='Saved. Return to Krillion and press Start.'
}
$('#clear').onclick=async()=>{await chrome.storage.session.remove(select.value);await show()}
show(true)
