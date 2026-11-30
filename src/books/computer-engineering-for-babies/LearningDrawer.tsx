import React from 'react';
import {
  getTruthTable,
  type PageDefinition,
} from './logicEngine';

interface LearningDrawerProps {
  page: PageDefinition;
  redActive: boolean;
  yellowActive: boolean;
  latchQ: boolean;
}

export const LearningDrawer: React.FC<LearningDrawerProps> = ({
  page,
  redActive,
  yellowActive,
  latchQ,
}) => {
  const table = getTruthTable(page.id, redActive, yellowActive, latchQ);

  return (
    <aside className="learning-drawer" aria-label="Giải thích nguyên lý & Bảng chân trị">
      <div className="learning-drawer__explain">
        <div className="learning-drawer__head">
          <span className="learning-drawer__formula" lang="en">
            {page.formula}
          </span>
          <h2 className="learning-drawer__title">{page.conceptTitleVi}</h2>
        </div>
        <p className="learning-drawer__text">{page.explanationVi}</p>
      </div>

      <div className="learning-drawer__table-wrap">
        <table className="truth-table">
          <caption>Bảng chân trị thời gian thực (hàng sáng = trạng thái hiện tại)</caption>
          <thead>
            <tr>
              {table.headers.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, idx) => (
              <tr
                key={idx}
                className={row.isActive ? 'truth-table__row--active' : undefined}
              >
                {row.inputs.map((cell, cIdx) => (
                  <td key={cIdx}>{cell}</td>
                ))}
                <td className="truth-table__output">{row.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </aside>
  );
};
