import StatCard from '../components/StatCard'
import cards from '../data/DashData'
export default function Dashbord() {
  
  return (
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
       { cards.map((card) =>(<StatCard
        key={card.id}
        titel={card.titel}
        count={card.count}
        icon={card.icon}
        color={card.color}
        iconColor={card.iconColor}
        />))}
    </div>
  )
}
