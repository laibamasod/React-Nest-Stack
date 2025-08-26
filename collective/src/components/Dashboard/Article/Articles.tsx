import { Box, Grid, CircularProgress } from '@mui/material';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ActionCard from '../Reusable/ActionCard';
import PaginationComponent from '../../Reusable/PaginationComponent';
import Axios from '../../../api/axios';
import { ARTICLE_URL } from '../../../api/endpoints';
import { Article } from '../../../types/types';
import ArticleContent from './ArticleContent';

const ARTICLES_PER_PAGE = 12;

const fetchArticles = async () => {
  const { data } = await Axios.get(ARTICLE_URL);
  return data;
};

const Articles = () => {
  const {
    data: articles = [],
    isLoading,
    error,
  } = useQuery<Article[]>({
    queryKey: ['articles'],
    queryFn: fetchArticles,
    staleTime: 1000 * 60 * 3, // Cache for 3 minutes
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const displayedArticles = articles.slice(
    startIndex,
    startIndex + ARTICLES_PER_PAGE
  );

  const handleReadButtonClick = (article: Article) => {
    setSelectedArticle(article);
  };

  const handleBackButtonClick = () => {
    setSelectedArticle(null);
  };

  return (
    <>
      {isLoading ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            margin: '3rem auto',
            width: '100%',
            justifyContent: 'center',
          }}
        >
          <CircularProgress />
        </Box>
      ) : error ? (
        <p>Failed to load articles</p>
      ) : selectedArticle ? (
        <ArticleContent
          selectedArticle={selectedArticle}
          handleBackButtonClick={handleBackButtonClick}
        />
      ) : (
        <Box
          sx={{
            maxWidth: '1500px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            margin: '3rem auto',
          }}
        >
          <Grid
            container
            columns={{ xl: 20 }}
            mb={4}
            gap={4}
            justifyContent="center"
            width="100%"
          >
            {displayedArticles.map((article, index) => (
              <ActionCard
                key={index}
                imgSrc={article.heroImg}
                title={article.title}
                subTitle={`${article.author} | Est.Time ${article.estimatedTime}`}
                onButtonClick={() => handleReadButtonClick(article)}
                buttonLabel="Read"
                isButtonActive={true}
                buttonActiveColor="var(--contrast)"
              />
            ))}
          </Grid>

          <PaginationComponent
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </Box>
      )}
    </>
  );
};

export default Articles;
