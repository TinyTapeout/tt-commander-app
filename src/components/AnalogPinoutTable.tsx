// SPDX-License-Identifier: Apache-2.0
// Copyright (C) 2024, Tiny Tapeout LTD

import { Table, TableBody, TableCell, TableHead, TableRow } from '@suid/material';
import { For } from 'solid-js';

export interface IAnalogPinoutProps {
  pinout: Record<string, string>;
  analogPins: number[];
  /** Label of each analog pin on the board, by internal analog index. */
  analogPinLabels: string[];
}

export function AnalogPinoutTable(props: IAnalogPinoutProps) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>
            <code>ua</code>
          </TableCell>
          <TableCell>PCB Pin</TableCell>
          <TableCell>Internal index</TableCell>
          <TableCell>Description</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <For each={Array.from(props.analogPins.entries())}>
          {([ua, analog]) => (
            <TableRow>
              <TableCell>{ua}</TableCell>
              <TableCell>{props.analogPinLabels[analog]}</TableCell>
              <TableCell>{analog}</TableCell>
              <TableCell>{props.pinout[`ua[${ua}]`]}</TableCell>
            </TableRow>
          )}
        </For>
      </TableBody>
    </Table>
  );
}
