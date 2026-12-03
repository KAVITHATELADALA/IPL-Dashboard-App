import {Component} from 'react'
import {Link} from 'react-router-dom'
import {Oval} from 'react-loader-spinner'

import './index.css'

class Home extends Component {
  state = {
    isLoading: true,
    teamsList: [],
  }

  componentDidMount() {
    this.getTeams()
  }

  getTeams = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()

    const updatedTeamsList = data.teams.map(each => ({
      id: each.id,
      name: each.name,
      teamImageUrl: each.team_image_url,
    }))

    this.setState({
      teamsList: updatedTeamsList,
      isLoading: false,
    })
  }

  renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Oval color="#ffffff" height={50} width={50} />
    </div>
  )

  renderTeamsList = () => {
    const {teamsList} = this.state

    return (
      <ul className="teams-list">
        {teamsList.map(each => (
          <li className="team-item" key={each.id}>
            <Link to={`/team-matches/${each.id}`} className="team-link">
              <img
                src={each.teamImageUrl}
                alt={each.name}
                className="team-logo"
              />
              <p>{each.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <div className="home-container">
        <div className="ipl-heading-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="ipl-logo"
          />
          <h1 className="main-heading">IPL Dashboard</h1>
        </div>

        {isLoading ? this.renderLoader() : this.renderTeamsList()}
      </div>
    )
  }
}

export default Home
