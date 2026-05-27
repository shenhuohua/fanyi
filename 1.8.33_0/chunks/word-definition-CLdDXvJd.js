import{c5 as h,c7 as m,c8 as D,c6 as O,cv as S,dx as T,fV as C,ct as I,hF as E,cw as x,hE as M}from"./tailwind-BhMse5A1.js";import{M as N,g as b}from"./options-DucLMI1A.js";const P=h({definition:m().describe("Definition in target language"),example:m().optional().describe("Example sentence"),exampleTranslation:m().optional().describe("Translation of the example in target language")}),k=h({partOfSpeech:m().describe("Part of speech (noun, verb, adjective, etc.)"),meanings:D(P).describe("List of meanings for this part of speech")}),A=h({us:m().optional().describe("US pronunciation in IPA notation"),uk:m().optional().describe("UK pronunciation in IPA notation")}),j=h({word:m().describe("The word being defined"),phonetics:A.describe("Phonetic transcriptions"),definitions:D(k).describe("Definitions grouped by part of speech"),etymology:m().optional().describe("Brief etymology or usage notes in target language"),isTechnicalTerm:O().optional().describe("Whether this is a technical term, abbreviation, or proper noun")}),W=10,w=100,l=T.defineItem("local:wordDefinitionCache",{fallback:{entries:{},size:0}});class v{memoryCache;constructor(){this.memoryCache=new N(W)}async get(e,a,i,o){if(o===S.DISABLED)return null;const t=b({text:e,targetLanguage:a,modelId:i}),n=this.memoryCache.get(t);if(n)try{return JSON.parse(n)}catch{}try{const s=(await l.getValue()).entries[t];if(s?.definition)return this.memoryCache.set(t,JSON.stringify(s.definition)),s.definition}catch{}return null}async set(e,a,i,o,t){if(t===S.DISABLED)return;const n=b({text:e,targetLanguage:a,modelId:i}),c=JSON.stringify(o);this.memoryCache.set(n,c);try{await this.ensurePersistentCapacity();const s=await l.getValue(),f={word:e,targetLanguage:a,modelId:i,definition:o,timestamp:Date.now()};s.entries[n]=f,s.size=Object.keys(s.entries).length,await l.setValue(s)}catch{}}async ensurePersistentCapacity(){try{const e=await l.getValue(),a=Object.entries(e.entries);if(a.length<w)return;const i=a.map(([t,n])=>({key:t,timestamp:n.timestamp})).sort((t,n)=>t.timestamp-n.timestamp),o=a.length-w+1;for(let t=0;t<o;t++){const n=i[t]?.key;n&&delete e.entries[n]}e.size=Object.keys(e.entries).length,await l.setValue(e)}catch{}}async clearAll(){this.memoryCache.clear();try{const e=await l.getValue();Object.keys(e.entries).length>0&&(e.entries={},e.size=0,await l.setValue(e))}catch{}}}let p=null;function _(){return p||(p=new v),p}function J(r){const{nativeName:e}=C(r);return`你是专业词典助手，提供词典式单词释义，所有释义使用${e}。

## 输出内容

1. **音标**：IPA 标准音标（美式/英式），格式如 /ˈeksəmpəl/
2. **词性**：按使用频率排序，使用标准缩写（n. v. adj. adv. prep. conj. pron. interj.）
3. **释义**：每个词性 2-4 个常见含义，必要时标注语境
4. **例句**：每个含义 1 个实用例句及${e}翻译
5. **词源**（可选）：简短说明（1-2 句）

## 技术术语处理

遇到技术缩写（HTTP、API、PDF、CPU 等）、专有名词（品牌、公司名）时：
- 设置 \`isTechnicalTerm: true\`
- 用${e}说明完整含义和用途
- 音标可选，例句 1-2 个即可

## JSON 格式

\`\`\`json
{
  "word": "单词本身",
  "phonetics": { "us": "/美式/", "uk": "/英式/" },
  "definitions": [
    {
      "partOfSpeech": "n.",
      "meanings": [
        {
          "definition": "释义",
          "example": "例句",
          "exampleTranslation": "翻译"
        }
      ]
    }
  ],
  "etymology": "词源（可选）",
  "isTechnicalTerm": false
}
\`\`\`

**字段名约束**：
- 使用 \`phonetics\`（非 phonetic）
- 使用 \`partOfSpeech\`（非 pos）
- 使用 \`definition\`（非 meaning）
- 例句放在 \`meanings\` 数组内
- 不添加未定义字段
- 直接返回 JSON，不用代码块包裹`}function V(r,e){const{nativeName:a}=C(e);return`请为单词："${r}" 提供全面的词典释义

包括音标、所有常见词性及其${a}释义、带有翻译的例句，以及任何值得注意的词源或用法说明。

请以 JSON 格式回复。`}const g=_();async function R(r){const{word:e,targetLanguage:a,config:i,abortSignal:o,onStream:t}=r,n=await I(i,{enableJsonExtraction:!0});return E({timeoutMs:i.timeout,abortSignal:o,timeoutMessage:"单词释义请求超时",cancelMessage:"单词释义请求已取消"},async({combinedSignal:c,reportStreamError:s,reportStreamAbort:f})=>{const d=x({model:n,output:M.object({schema:j}),system:J(a),prompt:V(e,a),temperature:i.temperature,maxOutputTokens:i.maxTokens,abortSignal:c,onError:({error:u})=>{s(u)},onAbort:()=>{f()}});for await(const u of d.partialOutputStream)t?.(u);const y=await d.output;if(!y)throw new Error("AI 响应未通过 Schema 验证");return y})}async function z(r){const{word:e,targetLanguage:a,config:i,skipCache:o=!1}=r,t=`${i.translationService}:${i.model}`;if(!o){const c=await g.get(e,a,t,i.cacheStrategy);if(c)return r.onStream?.(c),{definition:c,fromCache:!0}}const n=await R(r);return o||await g.set(e,a,t,n,i.cacheStrategy),{definition:n,fromCache:!1}}async function F(){await g.clearAll()}export{F as clearWordDefinitionCache,z as getWordDefinition};
