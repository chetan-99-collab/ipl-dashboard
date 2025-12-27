import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import {useParams, useHistory} from 'react-router-dom'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

const teamMatchesApiBase = 'https://apis.ccbp.in/ipl'

// Convert API response to camelCase
const toCamelLatest = lm => ({
  umpires: lm.umpires,
  result: lm.result,
  manOfTheMatch: lm.man_of_the_match,
  id: lm.id,
  date: lm.date,
  venue: lm.venue,
  competingTeam: lm.competing_team,
  competingTeamLogo: lm.competing_team_logo,
  firstInnings: lm.first_innings,
  secondInnings: lm.second_innings,
  matchStatus: lm.match_status,
})

const toCamelRecent = r => ({
  umpires: r.umpires,
  result: r.result,
  manOfTheMatch: r.man_of_the_match,
  id: r.id,
  date: r.date,
  venue: r.venue,
  competingTeam: r.competing_team,
  competingTeamLogo: r.competing_team_logo,
  firstInnings: r.first_innings,
  secondInnings: r.second_innings,
  matchStatus: r.match_status,
})

// Gradient classes for teams
const teamGradient = {
  RCB: 'gradient-rcb',
  KKR: 'gradient-kkr',
  MI: 'gradient-mi',
  SRH: 'gradient-srh',
  CSK: 'gradient-csk',
  RR: 'gradient-rr',
  PBKS: 'gradient-pbks',
  DC: 'gradient-dc',
}

const TeamMatches = () => {
  const {id} = useParams()
  const history = useHistory()
  const [isLoading, setIsLoading] = useState(true)
  const [teamBanner, setTeamBanner] = useState('')
  const [latestMatch, setLatestMatch] = useState(null)
  const [recentMatches, setRecentMatches] = useState([])

  useEffect(() => {
    const fetchMatches = async () => {
      setIsLoading(true)
      try {
        const res = await fetch(`${teamMatchesApiBase}/${id}`)
        const data = await res.json()
        setTeamBanner(data.team_banner_url)
        setLatestMatch(toCamelLatest(data.latest_match_details))
        setRecentMatches(data.recent_matches.map(toCamelRecent))
      } finally {
        setIsLoading(false)
      }
    }
    fetchMatches()
  }, [id])

  const bgClass = teamGradient[id] || 'gradient-default'

  return (
    <div className={`team-matches-bg ${bgClass}`}>
      <button
        type="button"
        onClick={() => history.goBack()}
        className="back-btn"
      >
        Back
      </button>
      {isLoading ? (
        <div testid="loader" className="loader-container">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      ) : (
        <div className="matches-content">
          <img src={teamBanner} alt="team banner" className="team-banner" />
          {latestMatch && <LatestMatch latestMatch={latestMatch} />}
          <ul className="recent-matches-list">
            {recentMatches.map(match => (
              <li key={match.id} className="recent-match-item">
                <MatchCard match={match} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default TeamMatches
