function classifyBranch(n){if(n==='main')return'main';return n.split('/')[0]||'other'}
function noteStoreKey(repo){return `atlas-branch-notes:${repo}`}
function repoNotes(repo){const base=structuredClone(S.notes.projects?.[repo]?.branches||{});try{const local=JSON.parse(localStorage.getItem(noteStoreKey(repo))||'{}');return {...base,...local}}catch{return base}}
function saveRepoNote(repo,branch,note){let local={};try{local=JSON.parse(localStorage.getItem(noteStoreKey(repo))||'{}')}catch{}local[branch]=note;localStorage.setItem(noteStoreKey(repo),JSON.stringify(local))}
function noteFor(repo,branch){return repoNotes(repo)[branch]||{kind:categoryLabel[classifyBranch(branch)]||'Rama',status:'Por documentar',why:'Contexto pendiente.',challenge:'Reto pendiente.',work:'Trabajo pendiente.',result:'Resultado pendiente.',source:'Editable'}}
