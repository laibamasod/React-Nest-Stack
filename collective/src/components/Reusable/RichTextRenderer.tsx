import React from 'react';
import parse, {
  DOMNode,
  domToReact,
  Element,
  HTMLReactParserOptions,
} from 'html-react-parser';
import { Typography, Link, Box } from '@mui/material';

interface RichTextRendererProps {
  content: string;
}

const RichTextRenderer: React.FC<RichTextRendererProps> = ({ content }) => {
  // Convert Markdown-style newlines to HTML
  const formattedContent = content.replace(/\n\n/g, '<br /><br />');

  // Custom rendering for specific tags
  const options: HTMLReactParserOptions = {
    replace: (domNode) => {
      if (domNode instanceof Element) {
        const typographyProps = { sx: { color: '#242424' } };
        switch (domNode.name) {
          case 'h1':
          case 'h2':
            return (
              <Typography variant="h4" {...typographyProps}>
                {domToReact(domNode.children as DOMNode[], options)}
              </Typography>
            );
          case 'h3':
          case 'h4':
            return (
              <Typography variant="h5" {...typographyProps}>
                {domToReact(domNode.children as DOMNode[], options)}
              </Typography>
            );
          case 'h5':
            return (
              <Typography variant="h6" {...typographyProps}>
                {domToReact(domNode.children as DOMNode[], options)}
              </Typography>
            );
          case 'p':
          case 'li':
            return (
              <Box sx={{ mb: 2, display: 'block' }}>
                <Typography variant="body1" {...typographyProps}>
                  {domToReact(domNode.children as DOMNode[], options)}
                </Typography>
              </Box>
            );
          case 'a':
            return (
              <Link
                href={domNode.attribs.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {domToReact(domNode.children as DOMNode[], options)}
              </Link>
            );
          default:
            return undefined;
        }
      }
    },
  };

  return <Box>{parse(formattedContent, options)}</Box>;
};

export default RichTextRenderer;
