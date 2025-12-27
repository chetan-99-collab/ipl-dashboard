import './index.css'

const LatestMatch = ({latestMatch}) => {
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatch

  return (
    <div className="latest-match-container">
      <h2 className="latest-title">Latest Match</h2>
      <div className="latest-main">
        <div className="latest-left">
          <p>{competingTeam}</p>
          <p>{date}</p>
          <p>{venue}</p>
          <p>{result}</p>
        </div>
        <div className="latest-right">
          <img
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
            className="latest-logo"
          />
          <p>{firstInnings}</p>
          <p>{secondInnings}</p>
          <p>{manOfTheMatch}</p>
          <p>{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
