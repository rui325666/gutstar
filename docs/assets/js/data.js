// Aggregate manuscript tables. null represents an infinite median or maximum.
const measurements = [
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "RRT-Connect",
  "median_first_s": 0.0955,
  "median_initial_cost": 2.716,
  "median_final_cost": 2.716,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "RRT#",
  "median_first_s": 0.4621,
  "median_initial_cost": 1.7138,
  "median_final_cost": 1.1505,
  "success_pct": 99
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "Informed RRT*",
  "median_first_s": 0.2341,
  "median_initial_cost": 1.6388,
  "median_final_cost": 1.122,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "LazyPRM*",
  "median_first_s": 0.0754,
  "median_initial_cost": 1.4385,
  "median_final_cost": 0.7041,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "BIT*",
  "median_first_s": 0.1233,
  "median_initial_cost": 1.3822,
  "median_final_cost": 0.5303,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "AIT*",
  "median_first_s": 0.1001,
  "median_initial_cost": 1.5104,
  "median_final_cost": 0.5298,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "EIT*",
  "median_first_s": 0.0237,
  "median_initial_cost": 1.391,
  "median_final_cost": 0.5295,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "EIRM*",
  "median_first_s": 0.0637,
  "median_initial_cost": 1.5569,
  "median_final_cost": 0.5617,
  "success_pct": 96
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "FIT*",
  "median_first_s": 0.0251,
  "median_initial_cost": 1.3816,
  "median_final_cost": 0.5298,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "GUT*",
  "median_first_s": 0.015,
  "median_initial_cost": 1.0676,
  "median_final_cost": 0.5203,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "RRT-Connect",
  "median_first_s": 0.657,
  "median_initial_cost": 5.7437,
  "median_final_cost": 5.7437,
  "success_pct": 99
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "RRT#",
  "median_first_s": 3.3186,
  "median_initial_cost": 4.3612,
  "median_final_cost": 3.9159,
  "success_pct": 61
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "Informed RRT*",
  "median_first_s": 2.4112,
  "median_initial_cost": 3.5269,
  "median_final_cost": 3.0146,
  "success_pct": 88
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "LazyPRM*",
  "median_first_s": 0.3618,
  "median_initial_cost": 2.7232,
  "median_final_cost": 2.2992,
  "success_pct": 97
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "BIT*",
  "median_first_s": 0.524,
  "median_initial_cost": 2.9129,
  "median_final_cost": 2.5323,
  "success_pct": 94
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "AIT*",
  "median_first_s": 0.5663,
  "median_initial_cost": 3.0779,
  "median_final_cost": 2.4928,
  "success_pct": 91
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "EIT*",
  "median_first_s": 0.172,
  "median_initial_cost": 3.0996,
  "median_final_cost": 2.4244,
  "success_pct": 97
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "EIRM*",
  "median_first_s": 0.6029,
  "median_initial_cost": 3.3499,
  "median_final_cost": 2.6875,
  "success_pct": 84
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "FIT*",
  "median_first_s": 0.1579,
  "median_initial_cost": 3.0252,
  "median_final_cost": 2.3496,
  "success_pct": 97
 },
 {
  "scene": "NP",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "GUT*",
  "median_first_s": 0.0555,
  "median_initial_cost": 2.1347,
  "median_final_cost": 1.2838,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "RRT-Connect",
  "median_first_s": 0.702,
  "median_initial_cost": 6.4122,
  "median_final_cost": 6.4122,
  "success_pct": 99
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "LazyPRM*",
  "median_first_s": 0.2661,
  "median_initial_cost": 4.0011,
  "median_final_cost": 2.8787,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "BIT*",
  "median_first_s": 0.3166,
  "median_initial_cost": 4.3921,
  "median_final_cost": 3.4429,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "AIT*",
  "median_first_s": 0.5204,
  "median_initial_cost": 4.7538,
  "median_final_cost": 3.8105,
  "success_pct": 96
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "EIT*",
  "median_first_s": 0.1181,
  "median_initial_cost": 4.5553,
  "median_final_cost": 3.837,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "EIRM*",
  "median_first_s": 0.2121,
  "median_initial_cost": 5.1053,
  "median_final_cost": 3.8449,
  "success_pct": 98
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "FIT*",
  "median_first_s": 0.0991,
  "median_initial_cost": 4.6907,
  "median_final_cost": 3.7212,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 16,
  "budget_s": 4,
  "planner": "GUT*",
  "median_first_s": 0.0417,
  "median_initial_cost": 3.8652,
  "median_final_cost": 1.687,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "RRT-Connect",
  "median_first_s": 3.1888,
  "median_initial_cost": 6.4459,
  "median_final_cost": 6.4459,
  "success_pct": 83
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "LazyPRM*",
  "median_first_s": 0.3907,
  "median_initial_cost": 6.1347,
  "median_final_cost": 4.5396,
  "success_pct": 99
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "BIT*",
  "median_first_s": 0.6904,
  "median_initial_cost": 6.7474,
  "median_final_cost": 5.4919,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "AIT*",
  "median_first_s": 1.0583,
  "median_initial_cost": 7.8753,
  "median_final_cost": 6.0458,
  "success_pct": 92
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "EIT*",
  "median_first_s": 0.2182,
  "median_initial_cost": 6.5502,
  "median_final_cost": 5.9209,
  "success_pct": 100
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "EIRM*",
  "median_first_s": 0.5263,
  "median_initial_cost": 7.8837,
  "median_final_cost": 6.0521,
  "success_pct": 97
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "FIT*",
  "median_first_s": 0.1481,
  "median_initial_cost": 6.4816,
  "median_final_cost": 5.9377,
  "success_pct": 99
 },
 {
  "scene": "NP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "GUT*",
  "median_first_s": 0.0591,
  "median_initial_cost": 5.1664,
  "median_final_cost": 2.7637,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "RRT-Connect",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 15
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "RRT#",
  "median_first_s": 0.2008,
  "median_initial_cost": 1.7621,
  "median_final_cost": 1.5421,
  "success_pct": 98
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "Informed RRT*",
  "median_first_s": 0.227,
  "median_initial_cost": 1.6728,
  "median_final_cost": 1.5238,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "LazyPRM*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 4
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "BIT*",
  "median_first_s": 1.3913,
  "median_initial_cost": 1.545,
  "median_final_cost": 1.4888,
  "success_pct": 98
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "AIT*",
  "median_first_s": 1.6834,
  "median_initial_cost": 1.629,
  "median_final_cost": 1.4945,
  "success_pct": 63
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "EIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 36
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "EIRM*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 6
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "FIT*",
  "median_first_s": 2.6898,
  "median_initial_cost": 1.71,
  "median_final_cost": 1.5689,
  "success_pct": 58
 },
 {
  "scene": "RR",
  "dimensions": 4,
  "budget_s": 4,
  "planner": "GUT*",
  "median_first_s": 0.093,
  "median_initial_cost": 1.5448,
  "median_final_cost": 1.3423,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "RRT-Connect",
  "median_first_s": 2.7984,
  "median_initial_cost": 4.189,
  "median_final_cost": 4.189,
  "success_pct": 79
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 9
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 19
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "LazyPRM*",
  "median_first_s": 1.1811,
  "median_initial_cost": 3.3874,
  "median_final_cost": 2.706,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "BIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 15
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "AIT*",
  "median_first_s": 5.7611,
  "median_initial_cost": 4.5036,
  "median_final_cost": 4.0722,
  "success_pct": 54
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "EIT*",
  "median_first_s": 0.9142,
  "median_initial_cost": 3.5793,
  "median_final_cost": 2.4007,
  "success_pct": 99
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "EIRM*",
  "median_first_s": 0.8374,
  "median_initial_cost": 3.4427,
  "median_final_cost": 2.4121,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "FIT*",
  "median_first_s": 0.8375,
  "median_initial_cost": 3.4657,
  "median_final_cost": 2.3941,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 8,
  "budget_s": 4,
  "planner": "GUT*",
  "median_first_s": 0.6795,
  "median_initial_cost": 3.1649,
  "median_final_cost": 2.3812,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "RRT-Connect",
  "median_first_s": 0.3239,
  "median_initial_cost": 7.0729,
  "median_final_cost": 7.0729,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 38
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 41
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "LazyPRM*",
  "median_first_s": 0.9058,
  "median_initial_cost": 6.5204,
  "median_final_cost": 5.098,
  "success_pct": 90
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "BIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 25
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "AIT*",
  "median_first_s": 4.3206,
  "median_initial_cost": 9.3351,
  "median_final_cost": 7.0307,
  "success_pct": 56
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "EIT*",
  "median_first_s": 0.2021,
  "median_initial_cost": 6.9138,
  "median_final_cost": 4.6727,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "EIRM*",
  "median_first_s": 0.2182,
  "median_initial_cost": 7.222,
  "median_final_cost": 4.8519,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "FIT*",
  "median_first_s": 0.2006,
  "median_initial_cost": 7.4038,
  "median_final_cost": 4.6782,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 16,
  "budget_s": 6,
  "planner": "GUT*",
  "median_first_s": 0.1649,
  "median_initial_cost": 6.3466,
  "median_final_cost": 4.6694,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "RRT-Connect",
  "median_first_s": 0.6373,
  "median_initial_cost": 10.3463,
  "median_final_cost": 10.3463,
  "success_pct": 100
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "RRT#",
  "median_first_s": 0.3268,
  "median_initial_cost": 9.1361,
  "median_final_cost": 6.6253,
  "success_pct": 95
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "Informed RRT*",
  "median_first_s": 0.3073,
  "median_initial_cost": 8.1076,
  "median_final_cost": 6.4227,
  "success_pct": 97
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "LazyPRM*",
  "median_first_s": 2.2386,
  "median_initial_cost": 8.924,
  "median_final_cost": 7.156,
  "success_pct": 85
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "BIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 10
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "AIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 25
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "EIT*",
  "median_first_s": 0.4105,
  "median_initial_cost": 11.0643,
  "median_final_cost": 6.8005,
  "success_pct": 76
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "EIRM*",
  "median_first_s": 0.3588,
  "median_initial_cost": 10.3462,
  "median_final_cost": 6.9088,
  "success_pct": 81
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "FIT*",
  "median_first_s": 0.3365,
  "median_initial_cost": 9.4833,
  "median_final_cost": 6.8829,
  "success_pct": 91
 },
 {
  "scene": "RR",
  "dimensions": 32,
  "budget_s": 8,
  "planner": "GUT*",
  "median_first_s": 0.2509,
  "median_initial_cost": 7.9552,
  "median_final_cost": 6.0843,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "RRT-Connect",
  "median_first_s": 0.4618,
  "median_initial_cost": 2.6686,
  "median_final_cost": 2.6686,
  "success_pct": 97
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 33
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 27
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "LazyPRM*",
  "median_first_s": 0.5279,
  "median_initial_cost": 2.6646,
  "median_final_cost": 2.1483,
  "success_pct": 86
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "BIT*",
  "median_first_s": 0.5835,
  "median_initial_cost": 2.4605,
  "median_final_cost": 2.2385,
  "success_pct": 83
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "AIT*",
  "median_first_s": 0.553,
  "median_initial_cost": 2.5555,
  "median_final_cost": 2.1925,
  "success_pct": 73
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "EIT*",
  "median_first_s": 0.1408,
  "median_initial_cost": 2.4368,
  "median_final_cost": 1.6132,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "EIRM*",
  "median_first_s": 0.1386,
  "median_initial_cost": 2.5021,
  "median_final_cost": 1.691,
  "success_pct": 99
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "FIT*",
  "median_first_s": 0.1302,
  "median_initial_cost": 2.3702,
  "median_final_cost": 1.608,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 4,
  "budget_s": 1,
  "planner": "GUT*",
  "median_first_s": 0.1002,
  "median_initial_cost": 2.0731,
  "median_final_cost": 1.4243,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "RRT-Connect",
  "median_first_s": 0.9763,
  "median_initial_cost": 4.1104,
  "median_final_cost": 4.1104,
  "success_pct": 80
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 39
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "Informed RRT*",
  "median_first_s": 1.357,
  "median_initial_cost": 4.2514,
  "median_final_cost": 4.23,
  "success_pct": 55
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "LazyPRM*",
  "median_first_s": 0.8465,
  "median_initial_cost": 4.1207,
  "median_final_cost": 3.356,
  "success_pct": 91
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "BIT*",
  "median_first_s": 0.9689,
  "median_initial_cost": 4.269,
  "median_final_cost": 4.1684,
  "success_pct": 70
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "AIT*",
  "median_first_s": 0.9293,
  "median_initial_cost": 4.4254,
  "median_final_cost": 3.7647,
  "success_pct": 78
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "EIT*",
  "median_first_s": 0.223,
  "median_initial_cost": 3.9085,
  "median_final_cost": 2.5503,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "EIRM*",
  "median_first_s": 0.2039,
  "median_initial_cost": 3.839,
  "median_final_cost": 2.6008,
  "success_pct": 98
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "FIT*",
  "median_first_s": 0.2016,
  "median_initial_cost": 4.0141,
  "median_final_cost": 2.5088,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 8,
  "budget_s": 1.5,
  "planner": "GUT*",
  "median_first_s": 0.1405,
  "median_initial_cost": 3.4233,
  "median_final_cost": 2.1885,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "RRT-Connect",
  "median_first_s": 1.879,
  "median_initial_cost": 7.3549,
  "median_final_cost": 7.3549,
  "success_pct": 94
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 36
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 39
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "LazyPRM*",
  "median_first_s": 1.4823,
  "median_initial_cost": 7.2593,
  "median_final_cost": 4.7903,
  "success_pct": 91
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "BIT*",
  "median_first_s": 1.9149,
  "median_initial_cost": 7.5887,
  "median_final_cost": 5.7736,
  "success_pct": 84
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "AIT*",
  "median_first_s": 2.1006,
  "median_initial_cost": 9.3775,
  "median_final_cost": 6.9253,
  "success_pct": 78
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "EIT*",
  "median_first_s": 0.5438,
  "median_initial_cost": 8.4133,
  "median_final_cost": 4.3001,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "EIRM*",
  "median_first_s": 0.588,
  "median_initial_cost": 8.0707,
  "median_final_cost": 4.3525,
  "success_pct": 99
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "FIT*",
  "median_first_s": 0.4688,
  "median_initial_cost": 7.5073,
  "median_final_cost": 4.2962,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 16,
  "budget_s": 3.5,
  "planner": "GUT*",
  "median_first_s": 0.3606,
  "median_initial_cost": 4.9266,
  "median_final_cost": 4.1031,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "RRT-Connect",
  "median_first_s": 0.9303,
  "median_initial_cost": 11.0251,
  "median_final_cost": 11.0251,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "LazyPRM*",
  "median_first_s": 0.2153,
  "median_initial_cost": 9.0464,
  "median_final_cost": 5.5444,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "BIT*",
  "median_first_s": 0.3077,
  "median_initial_cost": 11.4059,
  "median_final_cost": 5.8597,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "AIT*",
  "median_first_s": 0.4499,
  "median_initial_cost": 12.0864,
  "median_final_cost": 7.5025,
  "success_pct": 99
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "EIT*",
  "median_first_s": 0.1181,
  "median_initial_cost": 11.7881,
  "median_final_cost": 6.3724,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "EIRM*",
  "median_first_s": 0.1394,
  "median_initial_cost": 11.9439,
  "median_final_cost": 6.2512,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "FIT*",
  "median_first_s": 0.0987,
  "median_initial_cost": 13.1296,
  "median_final_cost": 6.0499,
  "success_pct": 100
 },
 {
  "scene": "DW",
  "dimensions": 32,
  "budget_s": 4,
  "planner": "GUT*",
  "median_first_s": 0.0694,
  "median_initial_cost": 8.1825,
  "median_final_cost": 5.2512,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "RRT-Connect",
  "median_first_s": 0.0468,
  "median_initial_cost": 2.6223,
  "median_final_cost": 2.6223,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 18
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 13
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "LazyPRM*",
  "median_first_s": 0.1546,
  "median_initial_cost": 2.5689,
  "median_final_cost": 1.4756,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "BIT*",
  "median_first_s": 0.4878,
  "median_initial_cost": 2.5029,
  "median_final_cost": 1.821,
  "success_pct": 89
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "AIT*",
  "median_first_s": 0.3845,
  "median_initial_cost": 2.4234,
  "median_final_cost": 1.602,
  "success_pct": 91
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "EIT*",
  "median_first_s": 0.0472,
  "median_initial_cost": 2.4169,
  "median_final_cost": 0.7336,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "EIRM*",
  "median_first_s": 0.0728,
  "median_initial_cost": 2.7545,
  "median_final_cost": 0.8393,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "FIT*",
  "median_first_s": 0.0427,
  "median_initial_cost": 2.3566,
  "median_final_cost": 0.7294,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 4,
  "budget_s": 2,
  "planner": "GUT*",
  "median_first_s": 0.0289,
  "median_initial_cost": 1.3161,
  "median_final_cost": 0.7182,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "RRT-Connect",
  "median_first_s": 0.6186,
  "median_initial_cost": 4.151,
  "median_final_cost": 4.151,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 19
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 22
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "LazyPRM*",
  "median_first_s": 0.9743,
  "median_initial_cost": 4.3891,
  "median_final_cost": 3.3275,
  "success_pct": 90
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "BIT*",
  "median_first_s": 3.0192,
  "median_initial_cost": 7.0193,
  "median_final_cost": null,
  "success_pct": 51
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "AIT*",
  "median_first_s": 1.8504,
  "median_initial_cost": 5.0254,
  "median_final_cost": 4.5855,
  "success_pct": 68
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "EIT*",
  "median_first_s": 0.4155,
  "median_initial_cost": 4.7537,
  "median_final_cost": 2.9845,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "EIRM*",
  "median_first_s": 0.4613,
  "median_initial_cost": 4.8153,
  "median_final_cost": 3.104,
  "success_pct": 98
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "FIT*",
  "median_first_s": 0.4044,
  "median_initial_cost": 4.4396,
  "median_final_cost": 2.9537,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 8,
  "budget_s": 3,
  "planner": "GUT*",
  "median_first_s": 0.3124,
  "median_initial_cost": 3.9303,
  "median_final_cost": 2.6149,
  "success_pct": 100
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "RRT-Connect",
  "median_first_s": 1.23,
  "median_initial_cost": 3.496,
  "median_final_cost": 3.496,
  "success_pct": 99
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "LazyPRM*",
  "median_first_s": 1.7044,
  "median_initial_cost": 9.3265,
  "median_final_cost": 4.9024,
  "success_pct": 91
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "BIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 50
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "AIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 15
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "EIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 13
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "EIRM*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 19
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "FIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 18
 },
 {
  "scene": "RP",
  "dimensions": 16,
  "budget_s": 5,
  "planner": "GUT*",
  "median_first_s": 0.1455,
  "median_initial_cost": 0.4801,
  "median_final_cost": 0.3201,
  "success_pct": 96
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "RRT-Connect",
  "median_first_s": 2.1214,
  "median_initial_cost": 3.2574,
  "median_final_cost": 3.2574,
  "success_pct": 89
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "RRT#",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "LazyPRM*",
  "median_first_s": 2.6109,
  "median_initial_cost": 8.9921,
  "median_final_cost": 4.9013,
  "success_pct": 88
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "BIT*",
  "median_first_s": 1.6084,
  "median_initial_cost": 9.3373,
  "median_final_cost": 6.3911,
  "success_pct": 89
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "AIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 38
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "EIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 45
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "EIRM*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 45
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "FIT*",
  "median_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 32
 },
 {
  "scene": "RP",
  "dimensions": 32,
  "budget_s": 6,
  "planner": "GUT*",
  "median_first_s": 0.8867,
  "median_initial_cost": 2.1494,
  "median_final_cost": 0.5507,
  "success_pct": 93
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "RRT-Connect",
  "median_first_s": 2.7997,
  "max_first_s": 7.5263,
  "median_initial_cost": 11.8,
  "median_final_cost": 11.8,
  "success_pct": 100
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "RRT#",
  "median_first_s": null,
  "max_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 2
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "max_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 1
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "LazyPRM*",
  "median_first_s": 2.1316,
  "max_first_s": 5.7342,
  "median_initial_cost": 14.1097,
  "median_final_cost": 9.8009,
  "success_pct": 100
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "BIT*",
  "median_first_s": null,
  "max_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 36
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "AIT*",
  "median_first_s": 5.0264,
  "max_first_s": null,
  "median_initial_cost": 11.25,
  "median_final_cost": 10.0052,
  "success_pct": 98
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "EIT*",
  "median_first_s": 1.9392,
  "max_first_s": 5.4334,
  "median_initial_cost": 12.3954,
  "median_final_cost": 8.3887,
  "success_pct": 100
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "EIRM*",
  "median_first_s": 1.9951,
  "max_first_s": 5.4301,
  "median_initial_cost": 12.0696,
  "median_final_cost": 8.4399,
  "success_pct": 100
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "FIT*",
  "median_first_s": 1.9061,
  "max_first_s": 3.595,
  "median_initial_cost": 11.7795,
  "median_final_cost": 8.0239,
  "success_pct": 100
 },
 {
  "scene": "SB",
  "dimensions": 7,
  "budget_s": 10,
  "planner": "GUT*",
  "median_first_s": 1.6381,
  "max_first_s": 3.2558,
  "median_initial_cost": 10.9196,
  "median_final_cost": 6.5063,
  "success_pct": 100
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "RRT-Connect",
  "median_first_s": 1.1136,
  "max_first_s": 3.581,
  "median_initial_cost": 16.7326,
  "median_final_cost": 16.7326,
  "success_pct": 100
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "RRT#",
  "median_first_s": 1.3132,
  "max_first_s": null,
  "median_initial_cost": 17.393,
  "median_final_cost": 17.393,
  "success_pct": 79
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "Informed RRT*",
  "median_first_s": 1.5697,
  "max_first_s": null,
  "median_initial_cost": 19.1289,
  "median_final_cost": 19.1289,
  "success_pct": 76
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "LazyPRM*",
  "median_first_s": 0.4974,
  "max_first_s": null,
  "median_initial_cost": 19.0914,
  "median_final_cost": 11.5471,
  "success_pct": 99
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "BIT*",
  "median_first_s": 0.6293,
  "max_first_s": 9.174,
  "median_initial_cost": 18.7872,
  "median_final_cost": 11.9679,
  "success_pct": 100
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "AIT*",
  "median_first_s": 0.5843,
  "max_first_s": 5.9325,
  "median_initial_cost": 23.23,
  "median_final_cost": 13.9874,
  "success_pct": 100
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "EIT*",
  "median_first_s": 0.5062,
  "max_first_s": 2.026,
  "median_initial_cost": 19.212,
  "median_final_cost": 11.6785,
  "success_pct": 100
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "EIRM*",
  "median_first_s": 0.3775,
  "max_first_s": 5.8187,
  "median_initial_cost": 19.4506,
  "median_final_cost": 11.8593,
  "success_pct": 100
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "FIT*",
  "median_first_s": 0.3499,
  "max_first_s": 1.5458,
  "median_initial_cost": 15.7598,
  "median_final_cost": 10.7305,
  "success_pct": 100
 },
 {
  "scene": "DB",
  "dimensions": 14,
  "budget_s": 12,
  "planner": "GUT*",
  "median_first_s": 0.192,
  "max_first_s": 1.4974,
  "median_initial_cost": 15.9918,
  "median_final_cost": 10.7926,
  "success_pct": 100
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "RRT-Connect",
  "median_first_s": 1.7373,
  "max_first_s": 7.375,
  "median_initial_cost": 25.8231,
  "median_final_cost": 25.8231,
  "success_pct": 100
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "RRT#",
  "median_first_s": null,
  "max_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "Informed RRT*",
  "median_first_s": null,
  "max_first_s": null,
  "median_initial_cost": null,
  "median_final_cost": null,
  "success_pct": 0
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "LazyPRM*",
  "median_first_s": 1.3864,
  "max_first_s": 4.5168,
  "median_initial_cost": 32.0193,
  "median_final_cost": 15.8031,
  "success_pct": 100
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "BIT*",
  "median_first_s": 3.0909,
  "max_first_s": null,
  "median_initial_cost": 28.9432,
  "median_final_cost": 19.0598,
  "success_pct": 98
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "AIT*",
  "median_first_s": 3.1475,
  "max_first_s": null,
  "median_initial_cost": 32.8996,
  "median_final_cost": 18.0275,
  "success_pct": 95
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "EIT*",
  "median_first_s": 1.4893,
  "max_first_s": 6.008,
  "median_initial_cost": 30.9783,
  "median_final_cost": 16.9629,
  "success_pct": 100
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "EIRM*",
  "median_first_s": 1.6084,
  "max_first_s": 5.5616,
  "median_initial_cost": 31.3827,
  "median_final_cost": 16.8473,
  "success_pct": 100
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "FIT*",
  "median_first_s": 1.5434,
  "max_first_s": 4.2917,
  "median_initial_cost": 28.3054,
  "median_final_cost": 16.9041,
  "success_pct": 100
 },
 {
  "scene": "DC",
  "dimensions": 14,
  "budget_s": 15,
  "planner": "GUT*",
  "median_first_s": 0.8053,
  "max_first_s": 2.5404,
  "median_initial_cost": 26.9391,
  "median_final_cost": 15.0153,
  "success_pct": 100
 }
];
const robots = [
 {
  "scene": "KS",
  "dimensions": 8,
  "budget_s": 1,
  "planner": "GUT*",
  "trials": 30,
  "success_pct": 96.67,
  "median_path_cost": 8.2421
 },
 {
  "scene": "KS",
  "dimensions": 8,
  "budget_s": 1,
  "planner": "FIT*",
  "trials": 30,
  "success_pct": 86.67,
  "median_path_cost": 10.0917
 },
 {
  "scene": "KS",
  "dimensions": 8,
  "budget_s": 1,
  "planner": "EIT*",
  "trials": 30,
  "success_pct": 83.33,
  "median_path_cost": 11.6277
 },
 {
  "scene": "ILS",
  "dimensions": 8,
  "budget_s": 2,
  "planner": "GUT*",
  "trials": 30,
  "success_pct": 96.67,
  "median_path_cost": 17.4511
 },
 {
  "scene": "ILS",
  "dimensions": 8,
  "budget_s": 2,
  "planner": "FIT*",
  "trials": 30,
  "success_pct": 76.67,
  "median_path_cost": 25.6709
 },
 {
  "scene": "ILS",
  "dimensions": 8,
  "budget_s": 2,
  "planner": "EIT*",
  "trials": 30,
  "success_pct": 70,
  "median_path_cost": 27.5923
 },
 {
  "scene": "KP",
  "dimensions": 31,
  "budget_s": 8,
  "planner": "GUT*",
  "trials": 30,
  "success_pct": 93.33,
  "median_path_cost": 27.8637
 },
 {
  "scene": "KP",
  "dimensions": 31,
  "budget_s": 8,
  "planner": "FIT*",
  "trials": 30,
  "success_pct": 70,
  "median_path_cost": 41.9697
 },
 {
  "scene": "KP",
  "dimensions": 31,
  "budget_s": 8,
  "planner": "EIT*",
  "trials": 30,
  "success_pct": 53.33,
  "median_path_cost": 47.2337
 }
];
