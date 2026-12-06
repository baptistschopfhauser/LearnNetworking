import { topology, osi, signal, bits } from './basics.js';
import { subnet, subnetPractice, switchSim, lpm, dijkstra } from './addressing.js';
import { tcp, cwnd } from './transport.js';
import { dns, http, tls, nat, firewall } from './apps.js';
import { terminal } from './terminal.js';
import { shell } from './shell.js';
import { session, sqli } from './web.js';
import { python } from './python.js';
import { wifi, loadbalancer } from './pro.js';
import { ipv6, vlan, vpn, email } from './net2.js';

export const WIDGETS = {
  topology, osi, signal, bits,
  subnet, 'subnet-practice': subnetPractice, switch: switchSim, lpm, dijkstra,
  tcp, cwnd, dns, http, tls, nat, firewall,
  terminal, shell, session, sqli, python, wifi, loadbalancer,
  ipv6, vlan, vpn, email,
};
