import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";

const PageContainer = styled(Container)(({ theme }) => ({
  paddingLeft: theme.space.md,
  paddingRight: theme.space.md,
  paddingBottom: `calc(${theme.sizes.navBar.height}px + env(safe-area-inset-bottom))`, // for phone viewport to prevent content at the bottom to be obscured by the navigation bar
  [theme.breakpoints.up("sm")]: {
    paddingLeft: theme.space.lg,
    paddingRight: theme.space.lg,
    paddingBottom: theme.space.none,
  },
}));

export default PageContainer;
