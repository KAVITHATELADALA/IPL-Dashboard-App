// Write your code here
import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props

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
  } = matchDetails

  return (
    <div>
      <p>{competingTeam}</p>
      <p>{date}</p>
      <p>{venue}</p>
      <p>{result}</p>
      <p>{umpires}</p>

      {/* ✅ REQUIRED FIELDS */}
      <p>{firstInnings}</p>
      <p>{secondInnings}</p>
      <p>{manOfTheMatch}</p>

      {/* ✅ CORRECT ALT */}
      <img src={competingTeamLogo} alt={`latest match ${competingTeam}`} />
    </div>
  )
}

export default LatestMatch
