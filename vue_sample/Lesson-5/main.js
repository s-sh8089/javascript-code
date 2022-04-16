const myComponent = {
  data: () => {
    return {
      parentMsg: "my component!",
      altMsg: "alt message!",
    }
  },
  template: `
    <div>
      <child-component v-bind:msg=parentMsg></child-component>
      <child-component v-bind:msg=altMsg></child-component>
    </div>
  `,
}

const childComponent = {
  data: () => {
    return {}
  },
  template: `
    <p>{{ msg }}</p>
  `,
  props: ['msg'],
}

const localComponent = {
  data: () => {
    return {
      msg: "hello local component!",
    }
  },
  template: '<p>{{ msg }}</p>',
}

const localComponent2 = {
  template: '<my-component></my-component>',
}

// component global registration
Vue.component('my-component', myComponent);
Vue.component('child-component', childComponent);

// Vue instance 1
var app1 = new Vue({
  el: '#app1',
  components: {
    'local-component': localComponent,
    'local-component2': localComponent2,
  },
  data: {
  },
  methods: {
  },
});