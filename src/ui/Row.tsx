import styled, { css } from "styled-components";

type RowPropTypes = {
  type: "horizontal" | "vertical";
};

const Row = styled.div<RowPropTypes>`
  display: flex;

  ${({ type }) => {
    switch (type) {
      case "horizontal":
        return css`
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
        `;
      case "vertical":
        return css`
          flex-direction: column;
          gap: 1.6rem;
        `;
    }
  }}
`;

export default Row;
