import {Component} from 'react'
import {Oval} from 'react-loader-spinner'
import {PieChart, Pie, Cell, Legend} from 'recharts'

import './index.css'

const COLORS = ['#18ed66', '#e31a1a', '#f7c948']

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

    const latestMatch = data.latest_match_details

    this.setState({
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: {
        competingTeam: latestMatch.competing_team,
        competingTeamLogo: latestMatch.competing_team_logo,
        date: latestMatch.date,
        firstInnings: latestMatch.first_innings,
        manOfTheMatch: latestMatch.man_of_the_match,
        matchStatus: latestMatch.match_status,
        result: latestMatch.result,
        secondInnings: latestMatch.second_innings,
        umpires: latestMatch.umpires,
        venue: latestMatch.venue,
      },
      recentMatches: data.recent_matches,
      isLoading: false,
    })
  }

  getMatchStatistics = () => {
    const {recentMatches} = this.state

    const won = recentMatches.filter(each => each.match_status === 'Won').length

    const lost = recentMatches.filter(
      each => each.match_status === 'Lost',
    ).length

    return [
      {count: won, language: 'Won'},
      {count: lost, language: 'Lost'},
    ]
  }

  renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Oval color="#ffffff" height={50} width={50} />
    </div>
  )

  renderLatestMatch = () => {
    const {latestMatchDetails} = this.state

    const {
      competingTeam,
      competingTeamLogo,
      date,
      firstInnings,
      manOfTheMatch,
      matchStatus,
      result,
      secondInnings,
      umpires,
      venue,
    } = latestMatchDetails

    return (
      <div className="latest-match-container">
        <h1 className="latest-match-heading">Latest Match</h1>

        <div className="latest-match-card">
          <div className="latest-match-details">
            <div>
              <p>{competingTeam}</p>
              <p>{date}</p>
              <p>{venue}</p>
              <p>{result}</p>
            </div>

            <img
              src={competingTeamLogo}
              alt={`latest match ${competingTeam}`}
              className="competing-team-logo"
            />
          </div>

          <hr className="separator" />

          <div className="match-details">
            <p className="match-label">First Innings</p>
            <p>{firstInnings}</p>

            <p className="match-label">Second Innings</p>
            <p>{secondInnings}</p>

            <p className="match-label">Man Of The Match</p>
            <p>{manOfTheMatch}</p>

            <p className="match-label">Umpires</p>
            <p>{umpires}</p>

            <p className="match-label">Match Status</p>
            <p>{matchStatus}</p>
          </div>
        </div>
      </div>
    )
  }

  renderMatchStatistics = () => {
    const statistics = this.getMatchStatistics()

    return (
      <div className="statistics-container">
        <h1 className="statistics-heading">Match Statistics</h1>

        <PieChart width={500} height={300}>
          <Pie
            data={statistics}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="count"
            nameKey="language"
          >
            {statistics.map((each, index) => (
              <Cell key={each.language} fill={COLORS[index]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </div>
    )
  }

  renderRecentMatchCard = each => (
    <li className="recent-match-item" key={each.id}>
      <img
        src={each.competing_team_logo}
        alt={`competing team ${each.competing_team}`}
        className="recent-team-logo"
      />

      <p>{each.competing_team}</p>
      <p>{each.result}</p>
      <p>{each.match_status}</p>
    </li>
  )

  renderRecentMatches = () => {
    const {recentMatches} = this.state

    return (
      <div className="recent-matches-container">
        <h1 className="recent-matches-heading">Recent Matches</h1>

        <ul className="recent-matches-list">
          {recentMatches.map(each => this.renderRecentMatchCard(each))}
        </ul>
      </div>
    )
  }

  renderTeamMatches = () => {
    const {teamBannerUrl} = this.state

    return (
      <div className="team-matches-container">
        <button
          type="button"
          className="back-button"
          onClick={() => this.props.history.push('/')}
        >
          Back
        </button>

        <img src={teamBannerUrl} alt="team banner" className="team-banner" />

        {this.renderLatestMatch()}
        {this.renderMatchStatistics()}
        {this.renderRecentMatches()}
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <div className="team-matches-bg">
        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
      </div>
    )
  }
}

export default TeamMatches
