import { Box, Button, Container, Typography } from '@mui/material';
import { ArticleContentProps } from '../../../types/types';
import SettingsProfile from '../../Settings/SettingsProfile';
import RichTextRenderer from '../../Reusable/RichTextRenderer';
const ArticleContent: React.FC<ArticleContentProps> = ({
  selectedArticle,
  handleBackButtonClick,
}) => {
  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Button onClick={handleBackButtonClick} sx={{ mb: 2 }} variant="outlined">
        Back
      </Button>

      {/* Article Content */}

      {/* Title */}
      <Typography
        variant="h3"
        fontWeight="bold"
        gutterBottom
        textAlign="left"
        color="#242424"
      >
        {selectedArticle.title}
      </Typography>

      {/* Settings Profile */}
      <SettingsProfile
        author={selectedArticle.author}
        time={selectedArticle.estimatedTime}
        createdAt={selectedArticle.createdAt}
        authorPicture={selectedArticle.heroImg}
        radius="30px"
        margin="0"
      />
      {/* Article Hero Image */}
      <Box
        component="img"
        src={selectedArticle.heroImg}
        alt={selectedArticle.title}
        sx={{
          mb: 3,
          display: 'block',
          marginLeft: 'auto',
          marginRight: 'auto',
          width: {
            xs: '100%',
            sm: '75%',
            md: '50%',
            lg: '55%',
          },
          height: 'auto',
        }}
      />
      {/* Article Content using RichTextRenderer */}
      <RichTextRenderer content={selectedArticle.content} />
    </Container>
  );
};

export default ArticleContent;
