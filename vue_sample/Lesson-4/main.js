'use strict';

// Vue インスタンス 1
var app1 = new Vue({
  el: '#app1',
  data: {
    scrollY: 0,
    resizeY: 0,
    timer: null,
  },
  created () {
    window.addEventListener('scroll', this.handleScroll);
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy () {
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', this.handleResize);
  },
  mounted () {
  },
  methods: {
    handleScroll () {
      if( this.timer == null ) {
        this.timer = setTimeout( () => {
          this.scrollY = window.scrollY;
          clearTimeout( this.timer );
          this.timer = null;
        }, 200);
      }
    },
    // Get window width -> use truncate ?
    handleResize () {
      if( this.timer == null ) {
        this.timer = setTimeout( () => {
          this.resizeY = window.innerWidth;
          clearTimeout( this.timer );
          this.timer = null;
        }, 200);
      }
      console.log(this.resizeY);
    },
  },
});
