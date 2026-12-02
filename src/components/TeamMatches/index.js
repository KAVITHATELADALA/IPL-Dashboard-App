// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import './index.css'

class TeamMatches extends Component {
  state = {
    isLoading: true,
    teamBannerUrl: '',
    latestMatchDetails: {},
    recentMatches: [],
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const latest = data.latest_match_details

    const updatedLatest = {
      umpires: latest.umpires,
      result: latest.result,
      date: latest.date,
      venue: latest.venue,
      competingTeam: latest.competing_team,
      competingTeamLogo: latest.competing_team_logo,
      firstInnings: latest.first_innings,
      secondInnings: latest.second_innings,
      manOfTheMatch: latest.man_of_the_match,
    }

    const updatedRecent = data.recent_matches.map(each => ({
      id: each.id,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      result: each.result,
      matchStatus: each.match_status,
      date: each.date,
    }))

    this.setState({
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: updatedLatest,
      recentMatches: updatedRecent,
      isLoading: false,
    })
  }

  render() {
    const {isLoading, teamBannerUrl, latestMatchDetails, recentMatches} =
      this.state

    if (isLoading) {
      return (
        <div testid="loader">
          <Loader type="Oval" color="#ffffff" />
        </div>
      )
    }

    const {
      umpires,
      result,
      date,
      venue,
      competingTeam,
      competingTeamLogo,
      firstInnings,
      secondInnings,
      manOfTheMatch,
    } = latestMatchDetails

    return (
      <div>
        <img src={teamBannerUrl} alt="team banner" />

        {/* Latest Match */}
        <div>
          <h1>Latest Matches</h1>

          <img src={competingTeamLogo} alt={`latest match ${competingTeam}`} />

          <p>{competingTeam}</p>
          <p>{date}</p>
          <p>{venue}</p>
          <p>{result}</p>
          <p>{umpires}</p>
          <p>{firstInnings}</p>
          <p>{secondInnings}</p>
          <p>{manOfTheMatch}</p>
        </div>

        {/* Recent Matches */}
        <ul>
          {recentMatches.map(each => (
            <li key={each.id}>
              <img
                src={each.competingTeamLogo}
                alt={`competing team ${each.competingTeam}`}
              />
              <p>{each.competingTeam}</p>
              <p>{each.result}</p>
              <p>{each.matchStatus}</p>
            </li>
          ))}
        </ul>
      </div>
    )
  }
}

export default TeamMatches
