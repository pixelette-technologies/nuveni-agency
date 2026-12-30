import { Container } from "@/components/common";
import { relevanceCopy } from "@/data/home";
import DemoPreviewFrame from "./DemoPreviewFrame";
import EditorialCopy from "./EditorialCopy";
import HomeSceneReveal from "./HomeSceneReveal";

export default function RelevanceSection() {
  return (
    <HomeSceneReveal
      className='homeScene homeScene--relevance'
      labelledBy='relevance-title'
    >
      <div className='homeScene__art'>
        <DemoPreviewFrame />
      </div>
      <div className='homeScene__body'>
        <Container className='main'>
          <div className='homeScene__inner'>
            <EditorialCopy copy={relevanceCopy} titleId='relevance-title' />
          </div>
        </Container>
      </div>
    </HomeSceneReveal>
  );
}
