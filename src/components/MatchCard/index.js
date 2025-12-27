import './index.css'

const MatchCard = ({match}) => {
  const {competingTeam, competingTeamLogo, result, matchStatus} = match

  return (
    <div className="match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-logo"
      />
      <p className="match-team">{competingTeam}</p>
      <p className="match-result">{result}</p>
      <p className={`match-status ${matchStatus === 'Won' ? 'won' : ''}`}>
        {matchStatus}
      </p>
    </div>
  )
}

export default MatchCard
