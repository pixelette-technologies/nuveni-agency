export default function DemoPreviewFrame() {
  return (
    <div className='demoPreview' aria-hidden='true'>
      <div className='demoPreview__chrome'>
        <span />
        <span />
        <span />
        <p>Private Demo Suite</p>
      </div>
      <div className='demoPreview__body'>
        <p className='demoPreview__kicker'>AI Visibility Diagnostic</p>
        <h3>Search and citation gaps</h3>
        <ul>
          <li>
            <span>Google SEO</span>
            <strong>In review</strong>
          </li>
          <li>
            <span>ChatGPT / Gemini / Perplexity</span>
            <strong>Citation gaps</strong>
          </li>
          <li>
            <span>Attribution</span>
            <strong>Fixes queued</strong>
          </li>
        </ul>
      </div>
    </div>
  );
}
