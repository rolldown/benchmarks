import styles from './Permissions.module.css';
import { useState } from 'react';
const roles = ['Viewer', 'Operator', 'Owner'];
const permissions = ['Read records', 'Edit records', 'Manage billing'];
export function Permissions() {
  const [grants, setGrants] = useState([
    [true, true, true],
    [false, true, true],
    [false, false, true],
  ]);
  return (
    <div className={styles.scroll}>
      <table className={styles.matrix}>
        <caption>Role permissions</caption>
        <thead>
          <tr>
            <th>Permission</th>
            {roles.map((role) => (
              <th key={role}>{role}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {permissions.map((permission, p) => (
            <tr key={permission}>
              <th scope="row">{permission}</th>
              {roles.map((role, r) => (
                <td key={role}>
                  <input
                    type="checkbox"
                    aria-label={role + ': ' + permission}
                    checked={grants[p][r]}
                    onChange={(e) =>
                      setGrants(
                        grants.map((row, i) =>
                          i === p
                            ? row.map((g, j) =>
                                j === r ? e.target.checked : g,
                              )
                            : row,
                        ),
                      )
                    }
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
