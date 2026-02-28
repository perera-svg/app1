import{t as e}from"./jsx-runtime-DsGsusFP.js";import{t}from"./plus-VwUwNy0G.js";import{t as n}from"./button-CATVM8Rv.js";var r=e(),i={title:`Shadcn/Button/Composition`,component:n,args:{children:`Button`,variant:`default`,size:`default`},parameters:{layout:`centered`,docs:{description:{component:`Composition-focused stories for icon + text and asChild link rendering.`}}},tags:[`autodocs`]};const a={args:{children:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t,{}),`Add Item`]})}},o={args:{variant:`link`},render:e=>(0,r.jsx)(n,{...e,asChild:!0,children:(0,r.jsx)(`a`,{href:`https://ui.shadcn.com/docs/components/button`,target:`_blank`,rel:`noreferrer`,children:`shadcn docs`})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Plus />
        Add Item
      </>
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "link"
  },
  render: args => <Button {...args} asChild>
      <a href="https://ui.shadcn.com/docs/components/button" target="_blank" rel="noreferrer">
        shadcn docs
      </a>
    </Button>
}`,...o.parameters?.docs?.source}}};const s=[`WithIcon`,`AsChildLink`];export{o as AsChildLink,a as WithIcon,s as __namedExportsOrder,i as default};