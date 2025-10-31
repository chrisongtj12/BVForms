import MilestoneButton from '../MilestoneButton';

export default function MilestoneButtonExample() {
  return (
    <div className="w-80 space-y-2 p-4">
      <MilestoneButton 
        name="2 Month Visit" 
        vaccineCount={3} 
        isActive={false} 
        onClick={() => console.log('2 month clicked')} 
      />
      <MilestoneButton 
        name="6 Month Visit" 
        vaccineCount={4} 
        isActive={true} 
        onClick={() => console.log('6 month clicked')} 
      />
    </div>
  );
}
