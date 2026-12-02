// Write your code here
import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'

import './index.css'

class Home extends Component {
  state = {teams: [], isLoading: true}

  componentDidMount() {
    this.getTeams()
  }

  getTeams = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()

    const updatedData = data.teams.map(each => ({
      id: each.id,
      name: each.name,
      teamImageUrl: each.team_image_url,
    }))

    this.setState({teams: updatedData, isLoading: false})
  }

  render() {
    const {teams, isLoading} = this.state

    if (isLoading) {
      return (
        <div testid="loader">
          <Loader type="Oval" color="#ffffff" />
        </div>
      )
    }

    return (
      <div>
        {/* ✅ IPL LOGO (THIS WAS MISSING) */}
        <img
          src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
          alt="ipl logo"
        />

        <h1>IPL Dashboard</h1>

        <ul>
          {teams.map(each => (
            <li key={each.id}>
              <Link to={`/team-matches/${each.id}`}>
                <img src={each.teamImageUrl} alt={each.name} />
                <p>{each.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  }
}

export default Home