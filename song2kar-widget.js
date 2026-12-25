import{n as e}from"./assets/src-BZCZYA-v.js";var t={decode:`Чтение файла`,separation:`Отделение голоса от музыки`,beats:`Темп`,melody:`Мелодия голоса`,lyrics:`Распознавание текста`,kar:`Сборка .kar`,vb4:`Сборка .vb4`,done:`Готово`},n=class extends HTMLElement{root=this.attachShadow({mode:`open`});connectedCallback(){this.root.innerHTML=`
      <style>
        :host { display: block; font: 14px/1.4 system-ui, sans-serif; max-width: 480px; }
        .box { border: 1px dashed #999; border-radius: 8px; padding: 16px; }
        progress { width: 100%; }
        a { display: inline-block; margin-right: 12px; }
        pre { white-space: pre-wrap; max-height: 200px; overflow: auto; background: #f6f6f6; padding: 8px; }
        .log { font: 12px/1.35 ui-monospace, monospace; color: #444; max-height: 240px; }
        [hidden] { display: none; }
      </style>
      <div class="box">
        <input type="file" accept="audio/*" part="input">
        <div class="status" hidden><progress max="1" value="0"></progress><div class="stage"></div></div>
        <div class="result" hidden><a class="vb4">Скачать .vb4</a><a class="kar">Скачать .kar</a><pre></pre></div>
        <div class="error" hidden style="color:#b00"></div>
        <details class="logbox" hidden><summary>Журнал</summary><pre class="log"></pre></details>
      </div>`;let e=this.root.querySelector(`input`);e.addEventListener(`change`,()=>e.files?.[0]&&this.run(e.files[0]))}async run(n){let r=e=>this.root.querySelector(e),i=r(`.status`),a=r(`.result`),o=r(`.error`),s=r(`progress`),c=r(`.stage`);i.hidden=!1,a.hidden=!0,o.hidden=!0;let l=r(`.logbox`),u=r(`.log`);l.hidden=!1,l.open=!0,u.textContent=``;let d=performance.now(),f=e=>{let t=((performance.now()-d)/1e3).toFixed(1).padStart(6);u.textContent+=`${t} s  ${e}\n`,u.scrollTop=u.scrollHeight,console.log(`[song2kar] ${t} s  ${e}`)},p=``;f(`${n.name}, ${(n.size/1e6).toFixed(1)} MB`);let m=new URLSearchParams(location.search),h=e=>this.getAttribute(e)??m.get(e)??void 0,g=h(`whisper-dtype`);try{let o=await e(n,{separator:h(`separator`),separatorUrl:h(`separator-url`),whisperModel:h(`whisper-model`),whisperDevice:h(`whisper-device`),whisperDtype:g?.startsWith(`{`)?JSON.parse(g):g,localModelPath:h(`local-model-path`),ortWasmPaths:h(`ort-wasm-paths`),claudeApiKey:h(`claude-api-key`)??void 0,claudeModel:h(`claude-model`),onProgress:(e,n,r)=>{e>=0&&(s.value=e),n!==p&&t[n]&&(c.textContent=t[n],f(`--- ${t[n]}`),p=n),r&&f(r)}}),l=n.name.replace(/\.[^.]+$/,``),u=r(`a.vb4`),d=r(`a.kar`);u.href=URL.createObjectURL(o.vb4),u.download=`${l}.vb4`,d.href=URL.createObjectURL(o.kar),d.download=`${l}.kar`,r(`.result pre`).textContent=o.lyrics,f(`done: ${o.notes} notes, language ${o.language}, ${o.bpm} BPM`),i.hidden=!0,a.hidden=!1,this.dispatchEvent(new CustomEvent(`song2kar-done`,{detail:o,bubbles:!0}))}catch(e){i.hidden=!0,o.hidden=!1,o.textContent=e instanceof Error?e.message:String(e),f(`ERROR: ${o.textContent}`),this.dispatchEvent(new CustomEvent(`song2kar-error`,{detail:e,bubbles:!0}))}}};customElements.get(`song2kar-converter`)||customElements.define(`song2kar-converter`,n);