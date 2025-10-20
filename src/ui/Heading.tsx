import styled, { css } from "styled-components";

type HeadingProps = {
  as?: "h1" | "h2" | "h3";
};

//kinda uselesstypechecking as "as" prop is dealed internally and we cant restrsict it, any other generic helper prop will not change the html element and bad bad for accesibility, we are struck, be careful

const Heading = styled.h1<HeadingProps>`
  ${({ as }) => {
    switch (as) {
      case "h1":
        return css`
          font-size: 3rem;
          font-weight: 600;
          line-height: 1.2;
        `;
      case "h2":
        return css`
          font-size: 2rem;
          font-weight: 600;
          line-height: 1.2;
        `;
      case "h3":
        return css`
          font-size: 2rem;
          font-weight: 500;
          line-height: 1.2;
        `;
    }
  }}
`;
export default Heading;
