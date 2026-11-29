

window.NDI_BOOT={st:'vor',err:null};
window.NDI_BOOT.on=function(e){var B=window.NDI_BOOT;if(B.st!=='ok'&&!B.err)B.err=String((e&&e.message)||'Skriptfehler').replace(/^Uncaught /,'')+(e&&e.lineno?' (Zeile '+e.lineno+')':'');};
window.addEventListener('error',window.NDI_BOOT.on);
const MD_NAME='North';
