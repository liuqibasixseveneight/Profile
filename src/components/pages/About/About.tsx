import {
  AboutContainer,
  AboutContent,
  AboutParagraph,
  AboutTitle,
  AboutWrapper,
} from './About.styles';

export const About = () => {
  return (
    <AboutWrapper>
      <AboutContainer>
        <AboutTitle>About</AboutTitle>
        <AboutContent>
          <AboutParagraph>
            Hi 👋 I'm a frontend developer based in the UK, passionate about
            creating beautiful and performant web experiences.
          </AboutParagraph>
          <AboutParagraph>
            I enjoy building things that work well and look good, always
            learning and improving along the way.
          </AboutParagraph>
          <AboutParagraph>
            I try to keep things simple and focus on what matters most - making
            things that people actually want to use.
          </AboutParagraph>
        </AboutContent>
      </AboutContainer>
    </AboutWrapper>
  );
};
