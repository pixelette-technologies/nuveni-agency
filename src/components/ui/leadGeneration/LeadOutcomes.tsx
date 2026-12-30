import { leadGenerationContent } from "@/data/services/leadGeneration";

const { outcomes } = leadGenerationContent;

const LeadOutcomes = () => {
  return (
    <ul className='lgOutcomes'>
      {outcomes.map(item => (
        <li className='lgOutcomes__item' key={item.title}>
          <p className='lgOutcomes__title'>{item.title}</p>
          <p className='lgOutcomes__body'>{item.body}</p>
        </li>
      ))}
    </ul>
  );
};

export default LeadOutcomes;
