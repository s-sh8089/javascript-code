'use strict';

const path = "img/"
var datas = {
  msg: 'hello world!',
  scroll: 0,
  items: ['red', 'green', 'blue'],
  int: 0,
  show: true,
  img_src_list:[ 
    {
      id: 1,
      src: path + 'cat_img_1.jpg',
      alt: 'cat',
      class: 'sample_img',
    },
    {
      id: 2,
      src: path + 'cat_img_2.jpg',
      alt: 'cat',
      class: 'sample_img',
    },
    {
      id: 3,
      src: path + 'cat_img_3.jpg',
      alt: 'cat',
      class: 'sample_img',
    },
  ],
  count: 0,
  isActive: true,
  flag: false,
}

// Vue インスタンス
var app = new Vue({
    el: '#app',
    data: datas,
    beforeCreate(){
      console.log('before create');
    },
    created(){
      console.log('created');
    },
    beforeMount(){
      console.log('before mount');
    },
    mounted(){
      console.log('mounted');
      this.img_src_list.push({
        id: 4,
        src: 'img/cat_img_1.jpg',
        alt: 'cat',
        class: 'sample_img',
      });
    },
    updated() {
      console.log('updated');
    },
    methods: {
      handleClick(event){
        alert(event.target.value);
      },
      toggleClick(event){
        setTimeout(()=>{
          if(this.show){
            this.show = false;
          }else{
            this.show = true;
          }
        }, 1000)
      },
      increment(){
        setTimeout(()=>{
          this.count += 1;
        }, 1000);
      },
    },
});


class Sample {
  constructor(){
    this.str = ["class function", "arrow function"]
  }
  test(){
    console.log(this.str[0]);
    let arrow_test = (param) => {
      console.log(param);
    }
    arrow_test(this.str[1]);
  }
  static static_test(){
    console.log("static function");
  }
}

class Hoge {
  test(){
    Sample.static_test();
  }
}

let sample = new Sample();
sample.test();
let hoge = new Hoge;
hoge.test();