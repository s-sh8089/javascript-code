'use strict';

// Vue インスタンス 1
var app1 = new Vue({
  el: '#app1',
  data: {

  },
  mounted () {
    console.log(this.$el);
    setTimeout(() => {
      this.$refs.headTitle.innerHTML = "use $refs update";
    }, 2000);
  },
  methods: {

  }
});

let app2 = new Vue({
  el: '#app2',
  data: {
    loaded: false,
    inputText: '',
  },
  methods: {
    popAlert(){
      alert("hogehoge");
    },
    wheelHandler(){
      console.log("e:wheel start");
    },
  },
});

let app3 = new Vue({
  el: '#app3',
  data: {
    inputData: {
      text: '',
      select: '',
      radio: '',
      check: [],
      date: '',
      file: '',
      range: 0,
    },
  },
  methods: {
    selectFile(event){
      let file = event.target.files[0];
      if(file){
        this.inputData.file = window.URL.createObjectURL(file);
      }
      console.log(this.inputData.file);
    }
  },
});