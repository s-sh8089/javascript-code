'use strict';

let monsterList = [
  {id: 1, name: 'Slime', life: 100},
  {id: 2, name: 'Goblin', life: 200},
  {id: 3, name: 'Wolf', life: 300},
  {id: 4, name: 'Ghost', life: 400},
  {id: 5, name: 'Dragon', life: 500},
]

// Vue インスタンス 1
var app1 = new Vue({
  el: '#app1',
  data: {
    displayState: true,
  },
  methods: {
    toggleClick(){
      if(this.displayState){
        this.displayState = false;
      }else{
        this.displayState = true;
      }
    },
  }
});

// Vue インスタンス 2
var app2 = new Vue({
    el: '#app2',
    data: {
      //モンスター名初期値
      setName:'Unicorn',
      monsters: monsterList,
    },
    created () {
      this.setMonsterLank();
    },
    beforeUpdate () {
      // this.$set(monsterList, 0, {
      //   id: 99, name: 'King-Slime', life: 10000
      // }); 
      //this.setMonsterLank();
    },
    methods: {
      doAdd(){
        // id の最大値を算出する
        let maxId = this.monsters.reduce(
          (acc, cur)=>{
            if(acc > cur.id){
              return acc;
            }else{
              return cur.id;
            }
            //return acc > cur.id ? acc:cur.id
          }, 0
        );
        // LPの最大値を算出する
        let maxLife = this.monsters.reduce(
          (acc, cur)=>{
            if(acc > cur.life){
              return acc;
            }else{
              return cur.life;
            }
            // return acc > cur.life ? acc:cur.life
          },0
        );
        this.monsters.push({
          id: maxId+1,
          name: this.setName,
          life: maxLife+100,
        });
      },
      doRemove(index){
        // 引数から1つ分の要素を削除する
        this.monsters.splice(index, 1);
      },
      doAtack(index){
        const min = 1;
        const max = 80;
        let atackPoint = Math.floor(Math.random() * (max + 1 - min)) + min;
        this.monsters[index].life -= atackPoint;
        this.monsters = this.monsters.filter((monster)=>{
          return monster.life > 0;
        });
        // if(this.monsters[index].life <= 0){
        //   this.doRemove(index)
        // }
      },
      setMonsterLank(){
        this.monsters.forEach((i)=>{
          if (i.life < 300){
            this.$set(i, 'difficulty', 'is-easy');
          } else if(i.life >= 500) {
            this.$set(i, 'difficulty', 'is-strong');
          } else {
            this.$set(i, 'difficulty', '');
          }
        }, this);
      },
    }
});