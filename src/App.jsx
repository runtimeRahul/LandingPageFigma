import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import ProjectManagemet from './Components/ProjectManagement'
import WorkTogether from './Components/WorkTogether'
import Plans from './Components/Plans'
import CustomizeNeed from './Components/CustomizeNeed'
import Taskey from './Components/Taskey'
import Data from './Components/Data'
import Sponsors from './Components/Sponsors'
import Teamsup from './Components/Teamsup'
import Review from './Components/Review'
import FooterOne from './Components/FooterOne'

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ProjectManagemet />
      <WorkTogether />
      <CustomizeNeed />
      <Plans />
      <Taskey />
      <Data />
      <Sponsors />
      <Teamsup />
      <Review />
      <FooterOne />
    </div>
  )
}