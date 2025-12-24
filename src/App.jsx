import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    person: {
      fullName: "Vegeta",
      bio: "Prince of all Saiyans. Elite warrior from the fallen Saiyan race, rival to Goku, and proud fighter striving to be the universe's strongest.",
      imgSrc:
        "https://i.pinimg.com/1200x/a6/77/63/a6776305ad34d1fdb656a0029ab01504.jpg",
      profession: "Saiyan Warrior",
    },
    shows: true,
    mountTime: 0,
    intervalId: null,
  };

  componentDidMount() {
    const intervalId = setInterval(() => {
      this.setState((prevState) => ({
        mountTime: prevState.mountTime + 1,
      }));
    }, 1000);

    this.setState({ intervalId });
  }

  componentWillUnmount() {
    if (this.state.intervalId) {
      clearInterval(this.state.intervalId);
    }
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, mountTime } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <button onClick={this.toggleShow}>
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {shows && (
            <div className="profile">
              <img
                src={person.imgSrc}
                alt={person.fullName}
                className="avatar"
              />
              <h2>{person.fullName}</h2>
              <p>{person.bio}</p>
              <h3>{person.profession}</h3>
            </div>
          )}

          <div className="timer">Component mounted {mountTime} seconds ago</div>
        </header>
      </div>
    );
  }
}

export default App;
