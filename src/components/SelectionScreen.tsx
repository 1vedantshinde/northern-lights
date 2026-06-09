import React from 'react';
import type { Theme } from '../store';

interface Props {
  onSelect: (theme: Theme) => void;
}

export const SelectionScreen: React.FC<Props> = ({ onSelect }) => {
  return (
    <div id="selection-screen">
      <div id="select-machine" className="side" onClick={() => onSelect('machine')}>
        [ THE MACHINE ]
      </div>
      <div id="select-samaritan" className="side" onClick={() => onSelect('samaritan')}>
        SAMARITAN
      </div>
    </div>
  );
};
