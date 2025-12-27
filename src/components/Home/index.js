import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import TeamCard from '../TeamCard'
import './index.css'

const teamsApiUrl = 'https://apis.ccbp.in/ipl'

const toCamel = team => ({
  id: team.id,
  name: team.name,
  teamImageUrl: team.team_image_url,
})

const Home = () => {
  const [teams, setTeams] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTeams = async () => {
      setIsLoading(true)
      try {
        const res = await fetch(teamsApiUrl)
        const data = await res.json()
        const formatted = data.teams.map(toCamel)
        setTeams(formatted)
      } finally {
        setIsLoading(false)
      }
    }
    fetchTeams()
  }, [])

  return (
    <div className="home-bg">
      <div className="home-header">
        <img
          src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
          alt="ipl logo"
          className="ipl-logo"
        />
        <h1 className="home-title">IPL Dashboard</h1>
      </div>
      {isLoading ? (
        <div testid="loader" className="loader-container">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      ) : (
        <ul className="teams-list">
          {teams.map(team => (
            <li key={team.id} className="team-list-item">
              <Link to={`/team-matches/${team.id}`} className="team-link">
                <TeamCard team={team} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Home
