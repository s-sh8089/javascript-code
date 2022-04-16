import React, { Component } from 'react';
import './App.css';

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
