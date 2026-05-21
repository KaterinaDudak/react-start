const { useState, useEffect } = React;

const el = React.createElement;

class Timer extends React.Component {
  constructor(props) {
    super(props);
    this.state = { seconds: 0 };
  }

  componentDidMount() {
    this.timerID = setInterval(() => this.tick(), 1000);
  }

  tick() {
    this.setState((prevState) => ({
      seconds: prevState.seconds + 1,
    }));
  }
    
  render() {
    return (
      <div>
        <h2>Пройшло {this.state.seconds} секунд.</h2>
      </div>
    );
  }
}

const domContainer = document.querySelector("#timer");
const root = ReactDOM.createRoot(domContainer);

// root.render(<Timer />);
root.render(el(Timer));
