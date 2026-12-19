import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-XNLa7H4D.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{c as r,n as i}from"./chunk-RDDDY3DX-CB56nNgm.js";import{n as a,t as o}from"./FallBackMessage-QU8BIUeh.js";function s({children:e}){let[t,n]=l.useState(!1);return l.useEffect(()=>{let e=e=>{e.preventDefault(),n(!0)};return window.addEventListener(`error`,e),()=>window.removeEventListener(`error`,e)},[]),t?u.jsx(o,{title:`Oops!`,message:`Something went wrong.`}):u.jsx(u.Fragment,{children:e})}function c(){let[e,t]=l.useState(!1);if(e)throw Error(`Simulated error for testing ErrorBoundary`);return u.jsx(`button`,{onClick:()=>t(!0),className:`px-4 py-2 bg-red-700 text-white rounded`,children:`Trigger Error`})}var l,u;function d(){return(d=e((()=>{l=t(),a(),u=n()})))()}var f,p,m,h;function g(){return(g=e((()=>{d(),r(),f=n(),p={tags:[`autodocs`,`chromatic`],component:s,parameters:{layout:`centered`,chromatic:{disableSnapshot:!1}}},m={render:()=>f.jsx(i,{children:f.jsx(s,{children:f.jsx(c,{})})})},h=[`Default`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MemoryRouter>
      <ErrorBoundary>
        <ErrorThrowingComponent />
      </ErrorBoundary>
    </MemoryRouter>
  ),
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Default,h as __namedExportsOrder,p as default};