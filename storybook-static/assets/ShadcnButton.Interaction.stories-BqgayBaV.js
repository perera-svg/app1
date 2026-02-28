import"./jsx-runtime-DsGsusFP.js";import{t as e}from"./button-CATVM8Rv.js";var{expect:t,fn:n,userEvent:r,within:i}=__STORYBOOK_MODULE_TEST__,a={title:`Shadcn/Button/Interaction`,component:e,args:{children:`Button`},parameters:{layout:`centered`,docs:{description:{component:`Behavioral stories with play functions for interaction, keyboard focus, and strict a11y validation.`}}},tags:[`autodocs`]};const o={args:{children:`Click Me`,onClick:n()},play:async({canvasElement:e,args:n})=>{let a=i(e).getByRole(`button`,{name:/click me/i});await r.click(a),await t(n.onClick).toHaveBeenCalledTimes(1)}},s={args:{children:`Cannot Click`,disabled:!0,onClick:n()},play:async({canvasElement:e,args:n})=>{let a=i(e).getByRole(`button`,{name:/cannot click/i});await r.click(a),await t(n.onClick).toHaveBeenCalledTimes(0)}},c={args:{children:`Focusable`},play:async({canvasElement:e})=>{let n=i(e).getByRole(`button`,{name:/focusable/i});await r.tab(),await t(n).toHaveFocus()}},l={args:{children:`A11y Checked`},parameters:{a11y:{test:`error`}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Click Me",
    onClick: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: /click me/i
    });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Cannot Click",
    disabled: true,
    onClick: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: /cannot click/i
    });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Focusable"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: /focusable/i
    });
    await userEvent.tab();
    await expect(button).toHaveFocus();
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    children: "A11y Checked"
  },
  parameters: {
    a11y: {
      test: "error"
    }
  }
}`,...l.parameters?.docs?.source}}};const u=[`ClickCallsHandler`,`DisabledDoesNotCallHandler`,`KeyboardFocus`,`A11yStrict`];export{l as A11yStrict,o as ClickCallsHandler,s as DisabledDoesNotCallHandler,c as KeyboardFocus,u as __namedExportsOrder,a as default};