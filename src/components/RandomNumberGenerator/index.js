import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {count: 0}

  onGenerate = () => {
    this.setState(prevState => ({count: Math.floor(Math.random() * 101)}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="total-background">
        <div className="container">
          <h1 className="heading">Random Number</h1>
          <p className="paragraph">
            Generate a random number in the range of 0 to 100
          </p>
          <button onClick={this.onGenerate} className="button">
            Generate
          </button>
          <p className="paragraph-2">{count}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
