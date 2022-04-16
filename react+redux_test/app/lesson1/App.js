import React, { Component } from 'react';
//import React from 'react';
//import PropTypes from 'prop-types';
import './App.css';

/* Class component*/
// class App extends Component {
//   render() {
//     const msg = 'hello React';
//     const dom = <h1 className="hoge">{ msg }</h1>;
//     return (
//       dom
//     );
//   }
// }

/* Functional component*/
// const App = () => {
//   let profiles = [
//     {name: "taro", age: 14},
//     {name: "jiro", age: 13},
//     {name: "sabu", age: 12},
//     {name: "shiro", age: 11},
//     {name: "goro", age: 10},
//     {name: "", age: 9}
//   ];
//   return (
//     <div>
//       {
//         profiles.map((profile, index) => {
//           return <User key={ index } name={ profile.name } age={ profile.age }/>
//         })
//       }
//     </div>
//   )
// }
// const User = (props) => {
//   return <div>My name is {props.name}. I am {props.age} years old.</div>
// }
// User.propTypes = {
//   name: PropTypes.string.isRequired,
//   age: PropTypes.number.isRequired,
// }

const App = () => {
  return (
    <Counter></Counter>
  )
}

class Counter extends Component {
  constructor(props){
    super(props);
    this.state = {
      count : 0,
      animation: "is-done",
    }
  }

  // 加算処理
  incrementHnadler = () => {
    this.setState({count: this.state.count + 1});
    this.setAnimation("is-increment");
    console.log(this.state.count);
  }
  // 減算処理
  decrementHandler = () => {
    this.setState({count: this.state.count - 1});
    this.setAnimation("is-decrement");
    console.log(this.state.count);
  }
  // アニメーション制御
  setAnimation(animationclassaName){
    this.setState({animation: animationclassaName});
    setTimeout(() => {
      this.setState({animation: "is-done"});
    }, 300);
  }
  render(){
    return (
      <div className="sample-component">
        <div className={ "base " + this.state.animation }>COUNT : { this.state.count }</div>
        <div>
          <button onClick={ this.incrementHnadler }>+1</button>
          <button onClick={ this.decrementHandler}>-1</button>
        </div>
      </div>
    );
  }
}

export default App;
