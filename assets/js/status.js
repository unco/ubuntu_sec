(function(){
var RELS=[["26.10","stonking"],["26.04 LTS","resolute"],["24.04 LTS","noble"],["22.04 LTS","jammy"],["20.04 LTS","focal"],["18.04 LTS","bionic"],["16.04 LTS","xenial"],["14.04 LTS","trusty"]];
var EDGE={bionic:1,xenial:1,trusty:1};
var PKGS=[{"p":"linux","r":[["F","7.3.0-10.10"],["F","7.0.0-43.43"],["F","6.8.0-149.149"],["F","5.15.0-203.213"],["C","5.4.0-247.267"],["C","4.15.0-263.275"],["C","4.4.0-293.327"],["N"]]},{"p":"linux-hwe","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["C","4.15.0-263.275~16.04.1"],["X"]]},{"p":"linux-hwe-5.4","r":[["X"],["X"],["X"],["X"],["X"],["C","5.4.0-247.267~18.04.1"],["X"],["X"]]},{"p":"linux-hwe-5.8","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-hwe-5.11","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-hwe-5.13","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-hwe-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-203.213~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-hwe-5.19","r":[["X"],["X"],["X"],["I","superseded by linux-hwe-6.2"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-6.2","r":[["X"],["X"],["X"],["I","superseded by linux-hwe-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-hwe-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-6.8","r":[["X"],["X"],["X"],["F","6.8.0-149.149~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-6.11","r":[["X"],["X"],["I","superseded by linux-hwe-6.14"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-6.17","r":[["X"],["X"],["I","end of life, was needed"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-7.0","r":[["X"],["X"],["F","7.0.0-43.43~24.04.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-hwe-edge","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["I","end of standard support"],["X"]]},{"p":"linux-lts-xenial","r":[["X"],["X"],["X"],["X"],["X"],["X"],["X"],["C","4.4.0-293.327~14.04.1"]]},{"p":"linux-kvm","r":[["X"],["X"],["X"],["F","5.15.0-1112.117"],["C","5.4.0-1156.165"],["C","4.15.0-1182.187"],["C","4.4.0-1165.176"],["X"]]},{"p":"linux-allwinner-5.19","r":[["X"],["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws","r":[["F","7.3.0-1004.4"],["F","7.0.0-1017.18"],["F","6.8.0-1069.74"],["F","5.15.0-1120.127"],["C","5.4.0-1169.180"],["C","4.15.0-1200.213"],["C","4.4.0-1202.217"],["C","4.4.0-1164.170"]]},{"p":"linux-aws-5.0","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-aws-5.3","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-aws-5.4","r":[["X"],["X"],["X"],["X"],["X"],["C","5.4.0-1169.180~18.04.1"],["X"],["X"]]},{"p":"linux-aws-5.8","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-aws-5.11","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-aws-5.13","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-aws-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1120.127~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-aws-5.19","r":[["X"],["X"],["X"],["I","superseded by linux-aws-6.2"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws-6.2","r":[["X"],["X"],["X"],["I","superseded by linux-aws-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-aws-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws-6.8","r":[["X"],["X"],["X"],["F","6.8.0-1069.74~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws-7.0","r":[["X"],["X"],["F","7.0.0-1017.18~24.04.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-aws-hwe","r":[["X"],["X"],["X"],["X"],["X"],["X"],["C","4.15.0-1200.213~16.04.1"],["X"]]},{"p":"linux-azure","r":[["F","7.3.0-1004.4"],["F","7.0.0-1020.21"],["F","6.8.0-1073.82"],["F","5.15.0-1126.135"],["V"],["I","end of standard support"],["C","4.15.0-1210.225~16.04.1"],["V"]]},{"p":"linux-azure-4.15","r":[["X"],["X"],["X"],["X"],["X"],["C","4.15.0-1210.225"],["X"],["X"]]},{"p":"linux-azure-5.3","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-azure-5.4","r":[["X"],["X"],["X"],["X"],["X"],["V"],["X"],["X"]]},{"p":"linux-azure-5.8","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-azure-5.11","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-azure-5.13","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-azure-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1126.135~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-azure-5.19","r":[["X"],["X"],["X"],["I","superseded by linux-azure-6.2"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-6.2","r":[["X"],["X"],["X"],["I","superseded by linux-azure-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-azure-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-6.8","r":[["X"],["X"],["X"],["F","6.8.0-1073.82~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-6.11","r":[["X"],["X"],["I","superseded by linux-azure-6.14"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-7.0","r":[["X"],["X"],["C","7.0.0-1020.21~24.04.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-fde","r":[["F","7.3.0-1004.5"],["F","7.0.0-1019.19"],["F","6.8.0-1071.78"],["F","5.15.0-1125.134"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-azure-fde-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1125.134~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-azure-fde-5.19","r":[["X"],["X"],["X"],["I","superseded by linux-azure-fde-6.2"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-fde-6.2","r":[["X"],["X"],["X"],["I","replaced by linux-azure-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-fde-6.8","r":[["X"],["X"],["X"],["F","6.8.0-1071.78~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-fde-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-fde-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-fde-7.0","r":[["X"],["X"],["F","7.0.0-1019.19~24.04.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-nvidia","r":[["X"],["X"],["C","6.8.0-1051.54"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-azure-nvidia-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-bluefield","r":[["X"],["X"],["X"],["X"],["C","5.4.0-1128.135"],["X"],["X"],["X"]]},{"p":"linux-azure-edge","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-fips","r":[["X"],["X"],["C","6.8.0-151.151+fips1"],["F","5.15.0-203.213+fips1"],["C","5.4.0-1143.153"],["C","4.15.0-1155.167"],["C","4.4.0-1134.141"],["X"]]},{"p":"linux-aws-fips","r":[["X"],["X"],["F","6.8.0-1069.74+fips1"],["F","5.15.0-1120.127+fips1"],["C","5.4.0-1169.180+fips1"],["C","4.15.0-2138.144"],["X"],["X"]]},{"p":"linux-azure-fips","r":[["X"],["X"],["F","6.8.0-1073.82+fips1"],["F","5.15.0-1126.135+fips1"],["V"],["C","4.15.0-2118.124"],["X"],["X"]]},{"p":"linux-gcp-fips","r":[["X"],["X"],["F","6.8.0-1073.81+fips1"],["F","5.15.0-1121.131+fips1"],["C","5.4.0-1172.182+fips1"],["C","4.15.0-2101.107"],["X"],["X"]]},{"p":"linux-gcp","r":[["F","7.3.0-1004.4"],["F","7.0.0-1017.19"],["F","6.8.0-1073.81"],["F","5.15.0-1121.131"],["C","5.4.0-1172.182"],["I","end of standard support"],["C","4.15.0-1193.210~16.04.1"],["X"]]},{"p":"linux-gcp-4.15","r":[["X"],["X"],["X"],["X"],["X"],["V"],["X"],["X"]]},{"p":"linux-gcp-5.3","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-gcp-5.4","r":[["X"],["X"],["X"],["X"],["X"],["C","5.4.0-1172.182~18.04.1"],["X"],["X"]]},{"p":"linux-gcp-5.8","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-gcp-5.11","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-gcp-5.13","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-gcp-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1121.131~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-gcp-5.19","r":[["X"],["X"],["X"],["I","superseded by linux-gcp-6.2"],["X"],["X"],["X"],["X"]]},{"p":"linux-gcp-6.2","r":[["X"],["X"],["X"],["I","superseded by linux-gcp-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-gcp-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-gcp-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-gcp-6.8","r":[["X"],["X"],["X"],["F","6.8.0-1073.81~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-gcp-6.11","r":[["X"],["X"],["I","superseded by linux-gcp-6.14"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-gcp-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-gcp-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-gcp-7.0","r":[["X"],["X"],["F","7.0.0-1017.19~24.04.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-gke","r":[["X"],["F","7.0.0-1010.11"],["F","6.8.0-1068.77"],["F","5.15.0-1116.122"],["I","end of kernel support"],["X"],["I","end of standard support"],["X"]]},{"p":"linux-gke-4.15","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-gke-5.4","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-gke-5.15","r":[["X"],["X"],["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"]]},{"p":"linux-gkeop","r":[["X"],["X"],["F","6.8.0-1053.57"],["F","5.15.0-1103.111"],["I","end of kernel support"],["X"],["X"],["X"]]},{"p":"linux-gkeop-5.4","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-gkeop-5.15","r":[["X"],["X"],["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"]]},{"p":"linux-ibm","r":[["X"],["F","7.0.0-1018.18"],["F","6.8.0-1069.70"],["F","5.15.0-1114.118"],["C","5.4.0-1115.120"],["X"],["X"],["X"]]},{"p":"linux-ibm-5.4","r":[["X"],["X"],["X"],["X"],["X"],["C","5.4.0-1115.120~18.04.1"],["X"],["X"]]},{"p":"linux-ibm-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1114.118~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-ibm-6.8","r":[["X"],["X"],["X"],["F","6.8.0-1069.70~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-intel-5.13","r":[["X"],["X"],["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"]]},{"p":"linux-intel-iotg","r":[["X"],["X"],["X"],["F","5.15.0-1115.121"],["X"],["X"],["X"],["X"]]},{"p":"linux-intel-iotg-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1115.121~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-iot","r":[["X"],["X"],["X"],["X"],["C","5.4.0-1073.76"],["X"],["X"],["X"]]},{"p":"linux-intel-iot-realtime","r":[["X"],["X"],["X"],["F","5.15.0-1112.116"],["X"],["X"],["X"],["X"]]},{"p":"linux-lowlatency","r":[["X"],["X"],["F","6.8.0-149.149.1"],["F","5.15.0-198.208"],["X"],["X"],["X"],["X"]]},{"p":"linux-lowlatency-hwe-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-198.208~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-lowlatency-hwe-5.19","r":[["X"],["X"],["X"],["I","superseded by linux-lowlatency-hwe-6.2"],["X"],["X"],["X"],["X"]]},{"p":"linux-lowlatency-hwe-6.2","r":[["X"],["X"],["X"],["I","superseded by linux-lowlatency-hwe-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-lowlatency-hwe-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-lowlatency-hwe-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-lowlatency-hwe-6.8","r":[["X"],["X"],["X"],["F","6.8.0-149.149.1~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-lowlatency-hwe-6.11","r":[["X"],["X"],["I","replaced by linux-hwe-6.14"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia","r":[["X"],["F","7.0.0-1025.26"],["F","6.8.0-1067.70"],["F","5.15.0-1115.116"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-6.2","r":[["X"],["X"],["X"],["I","superseded by linux-nvidia-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-nvidia-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-6.8","r":[["X"],["X"],["X"],["C","6.8.0-1067.70~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-6.11","r":[["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-7.0","r":[["X"],["X"],["F","7.0.0-1025.26~24.04.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-bos","r":[["X"],["F","7.0.0-2024.25"],["X"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-lowlatency","r":[["X"],["X"],["F","6.8.0-1067.70.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-tegra","r":[["X"],["X"],["F","6.8.0-1039.40"],["F","5.15.0-1071.73"],["X"],["X"],["X"],["X"]]},{"p":"linux-nvidia-tegra-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1071.73~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-nvidia-tegra-igx","r":[["X"],["X"],["X"],["V"],["X"],["X"],["X"],["X"]]},{"p":"linux-oracle","r":[["F","7.3.0-1004.4"],["F","7.0.0-1016.18"],["F","6.8.0-1067.71"],["F","5.15.0-1117.123"],["V"],["V"],["V"],["X"]]},{"p":"linux-oracle-5.0","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-oracle-5.3","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"]]},{"p":"linux-oracle-5.4","r":[["X"],["X"],["X"],["X"],["X"],["V"],["X"],["X"]]},{"p":"linux-oracle-5.8","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-oracle-5.11","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-oracle-5.13","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-oracle-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1117.123~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-oracle-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-oracle-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-oracle-6.8","r":[["X"],["X"],["X"],["F","6.8.0-1067.71~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-oracle-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-oracle-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-oracle-7.0","r":[["X"],["X"],["F","7.0.0-1016.18~24.04.1"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem","r":[["X"],["X"],["X"],["X"],["X"],["I","end of standard support"],["I","end of standard support"],["X"]]},{"p":"linux-oem-5.6","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-oem-5.10","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-oem-5.13","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-oem-5.14","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-oem-5.17","r":[["X"],["X"],["X"],["I","superseded by linux-oem-6.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-6.0","r":[["X"],["X"],["X"],["I","superseded by linux-oem-6.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-6.1","r":[["X"],["X"],["X"],["I","superseded by linux-oem-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-oem-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-6.8","r":[["X"],["X"],["I","superseded by linux-oem-6.14"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-6.11","r":[["X"],["X"],["I","superseded by linux-oem-6.14"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-6.17","r":[["X"],["X"],["I","end of life, was needed"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-oem-7.0","r":[["X"],["F","7.0.0-1018.18"],["X"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-raspi","r":[["F","7.3.0-1004.4"],["F","7.0.0-1023.23"],["F","6.8.0-1068.72"],["F","5.15.0-1113.116"],["C","5.4.0-1151.164"],["X"],["X"],["X"]]},{"p":"linux-raspi2","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["I","end of standard support"],["I","end of standard support"],["X"]]},{"p":"linux-raspi-5.4","r":[["X"],["X"],["X"],["X"],["X"],["C","5.4.0-1151.164~18.04.1"],["X"],["X"]]},{"p":"linux-raspi-realtime","r":[["X"],["X"],["F","6.8.0-2056.58"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-realtime","r":[["F","7.3.0-10.10.1"],["F","7.0.0-43.43.1"],["F","6.8.1-1064.65"],["F","5.15.0-1119.128"],["X"],["X"],["X"],["X"]]},{"p":"linux-realtime-6.8","r":[["X"],["X"],["X"],["F","6.8.1-1064.65~22.04.1"],["X"],["X"],["X"],["X"]]},{"p":"linux-realtime-6.14","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-riscv","r":[["F","7.3.0-10.10.1"],["V"],["I","replaced by linux-riscv-6.14"],["I","end of kernel support"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-riscv-5.8","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-riscv-5.11","r":[["X"],["X"],["X"],["X"],["I","end of standard support"],["X"],["X"],["X"]]},{"p":"linux-riscv-5.15","r":[["X"],["X"],["X"],["X"],["F","5.15.0-1114.118~20.04.1"],["X"],["X"],["X"]]},{"p":"linux-riscv-5.19","r":[["X"],["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"],["X"]]},{"p":"linux-riscv-6.5","r":[["X"],["X"],["X"],["I","superseded by linux-riscv-6.8"],["X"],["X"],["X"],["X"]]},{"p":"linux-riscv-6.8","r":[["X"],["X"],["X"],["F","6.8.0-149.149~22.04.2"],["X"],["X"],["X"],["X"]]},{"p":"linux-riscv-6.14","r":[["X"],["X"],["I","superseded by linux-riscv-6.17"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-riscv-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-riscv-7.0","r":[["X"],["X"],["F","7.0.0-43.43.1~24.04.2"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-starfive-5.19","r":[["X"],["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"],["X"]]},{"p":"linux-starfive-6.2","r":[["X"],["X"],["X"],["I","superseded by linux-starfive-6.5"],["X"],["X"],["X"],["X"]]},{"p":"linux-starfive-6.5","r":[["X"],["X"],["X"],["I","end of kernel support"],["X"],["X"],["X"],["X"]]},{"p":"linux-vmware","r":[["X"],["N"],["F","6.8.0-1010.10"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-xilinx","r":[["X"],["X"],["C","6.8.0-1042.43"],["X"],["X"],["X"],["X"],["X"]]},{"p":"linux-xilinx-zynqmp","r":[["X"],["X"],["X"],["C","5.15.0-1083.87"],["C","5.4.0-1087.91"],["X"],["X"],["X"]]},{"p":"linux-realtime-6.17","r":[["X"],["X"],["I","end of life, was needs-triage"],["X"],["X"],["X"],["X"],["X"]]}];
var DAY=864e5, T0=Date.UTC(2026,9,27);
// A few fixes landed moments ago (relative to page load) so relative times show minutes and hours.
var RECENT={"linux/0":27,"linux/1":60,"linux/3":4*60,"linux-aws/0":12,"linux-fips/2":2*60,"linux-gcp/1":45,"linux-oracle/0":3*60};
// Illustrative: jammy shown as fixed in -security only (proposal item 4)
PKGS[0].r[3][0]="P";
PKGS.forEach(function(pk){pk.r.forEach(function(st,ri){
  if(st[0]==="F"||st[0]==="C"||st[0]==="P") st[2]=fixTime(pk.p,ri,st[0]);
});});
var BASE=JSON.parse(JSON.stringify(PKGS));
var JIG=window.JIG||{cand:"amber",channels:false,state:"mixed",time:"gmt"};
// Illustrative fix times (jig "Time fixed"), stable per package and release.
// CVE published 15 Oct 2026; candidates from 27 Oct; released fixes 28 Oct to 25 Nov.
// linux-fips/jammy matches USN-9027-2 (13 Nov 2026).
function hash(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function fixTime(p,ri,kind){
  if(RECENT[p+"/"+ri]!=null) return Date.now()-RECENT[p+"/"+ri]*6e4;
  if(p==="linux-fips"&&ri===3&&kind==="F") return Date.UTC(2026,10,13,14,32);
  var h=hash(p+"/"+ri+"/"+kind), mins=(h%600)+7*60; // 07:00 to 16:59 GMT
  if(kind==="P") return Date.UTC(2026,10,30)+mins*6e4;
  if(kind==="C") return T0+((h>>>10)%30)*DAY+mins*6e4;
  return T0+(1+(h>>>10)%29)*DAY+mins*6e4;
}
// Jig "State": mixed is the real data; highly vulnerable is early in the window
// (only 26.10 fixed, candidates only for linux and linux-fips); highly fixed is late
// (candidates and -security-only fixes released, the vulnerable stragglers remain).
function applyState(){
  PKGS=BASE.map(function(pk){
    return {p:pk.p, r:pk.r.map(function(st,ri){
      var s=st[0];
      if(JIG.state==="vulnerable"){
        if(s==="F"||s==="P") return ri===0?["F",st[1],st[2]]:["V"];
        if(s==="C") return (pk.p==="linux"||pk.p==="linux-fips")?st.slice():["V"];
      }
      if(JIG.state==="fixed"){
        if(s==="C") return ["F",st[1],Math.min(st[2]+5*DAY,Date.now()-90*6e4)];
        if(s==="P") return ["F",st[1],st[2]];
      }
      return st.slice();
    })};
  });
}
applyState();

var USNS={"linux-fips/jammy":"USN-9027-2"};
var state={expanded:false};
var $=function(id){return document.getElementById(id);};
var ico=function(n){return '<svg class="ic"><use href="#i-'+n+'"/></svg>';};
var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};

var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function gmt(t){
  var d=new Date(t), pad=function(n){return (n<10?"0":"")+n;};
  return '<span class="nw">'+d.getUTCDate()+" "+MON[d.getUTCMonth()]+" "+d.getUTCFullYear()+',</span> <span class="nw">'+pad(d.getUTCHours())+":"+pad(d.getUTCMinutes())+" GMT</span>";
}
function ago(t){
  var s=(t-Date.now())/1000, rtf=new Intl.RelativeTimeFormat("en",{numeric:"auto"});
  var m=Math.round(-s/60), h=Math.round(-s/3600);
  if(-s<60) return "just now";
  if(m<60) return m+(m===1?" min":" mins")+" ago";
  if(-s<86400) return h+(h===1?" hr":" hrs")+" ago";
  var u=[["year",31536e3],["month",2592e3],["week",604800],["day",86400]];
  for(var i=0;i<u.length;i++){ if(Math.abs(s)>=u[i][1]) return rtf.format(Math.round(s/u[i][1]),u[i][0]); }
  return "just now";
}
function showTime(){return JIG.time&&JIG.time!=="off";}
function timeCell(t,note){
  var html="";
  if(t){
    var plain=gmt(t).replace(/<[^>]+>/g,"");
    if(JIG.time==="relative") html='<time datetime="'+new Date(t).toISOString()+'" title="'+plain+'">'+ago(t)+'</time>';
    else if(JIG.time==="mixed") html='<time datetime="'+new Date(t).toISOString()+'">'+ago(t)+'<span class="abs">'+gmt(t)+'</span></time>';
    else html='<time datetime="'+new Date(t).toISOString()+'">'+gmt(t)+'</time>';
    if(note) html+='<span class="note">'+note+'</span>';
  } else html='<span class="none" aria-label="Not fixed">&ndash;</span>';
  return '<td class="tm">'+html+'</td>';
}
function abi(v){return v.replace(/[~+].*$/,"").replace(/\.\d+$/,"");}
function flavour(p){
  if(p==="linux") return "generic";
  var m=p.match(/^linux-(aws|azure|gcp|kvm|oracle|ibm|raspi|gke|gkeop|bluefield|nvidia)$/);
  return m?m[1]:null;
}
function img(p,v){
  var f=flavour(p), a=abi(v);
  return f ? {img:"linux-image-"+a+"-"+f, mods:"linux-modules-"+a+"-"+f, uname:a+"-"+f}
           : {img:'linux-image-'+a+'-<span class="ph">&lt;flavour&gt;</span>', mods:'linux-modules-'+a+'-<span class="ph">&lt;flavour&gt;</span>', uname:a+'-&lt;flavour&gt;'};
}
function howto(p,code,v){
  var k=img(p,v);
  if(EDGE[code]) return '<p class="warn">Edge builds are pre-release. Ubuntu Pro is required. Test before rolling out widely.</p>'+
    '<pre><span class="c"># Requires an attached Ubuntu Pro subscription</span>\nsudo pro status\nsudo pro enable <span class="ph">&lt;edge-service&gt;</span>\nsudo apt update\nsudo apt install '+k.img+'\nsudo reboot\nuname -r   <span class="c"># '+k.uname+'</span></pre>'+
    '<p><a href="#">About the Edge archive</a> · <a href="#">Get Ubuntu Pro</a></p>';
  return '<p class="warn">Packages in -proposed have not finished verification. Test on a non-critical machine first, or apply the mitigation above until the fix is released.</p>'+
    '<ol class="steps"><li>Enable '+code+'-proposed at low priority so only the packages you ask for come from it.</li><li>Install the candidate kernel and reboot.</li><li>Confirm the running kernel, then remove -proposed once the fix reaches -security.</li></ol>'+
    '<pre><span class="c"># 1. Add -proposed with a low pin</span>\necho "deb http://archive.ubuntu.com/ubuntu '+code+'-proposed main restricted" \\\n  | sudo tee /etc/apt/sources.list.d/'+code+'-proposed.list\nprintf \'Package: *\\nPin: release a='+code+'-proposed\\nPin-Priority: 400\\n\' \\\n  | sudo tee /etc/apt/preferences.d/proposed-updates\n\n<span class="c"># 2. Install the candidate kernel only</span>\nsudo apt update\nsudo apt install -t '+code+'-proposed \\\n  '+k.img+' '+k.mods+'\nsudo reboot\n\n<span class="c"># 3. Confirm</span>\nuname -r   <span class="c"># '+k.uname+'</span></pre>'+
    '<p>Found a regression? <a href="#">Report it on Launchpad</a> with the tag <code>verification-failed-'+code+'</code>.</p>';
}
function cell(p,code,st){
  var s=st[0], v=st[1];
  if(s==="F"){
    var usn=USNS[p+"/"+code];
    return '<div class="st">'+ico("fixed")+'<div class="head">Fixed <span class="ver">in '+esc(v)+'</span></div>'+
      (usn?'<div class="sub"><a href="'+usn+'.html">'+usn+'</a></div>':'')+'</div>';
  }
  if(s==="P") return '<div class="st">'+ico("pocket")+'<div class="head">Fixed <span class="ver">in '+esc(v)+'</span></div><div class="sub">Available now in <span class="pocket">-security</span>. Reaching <span class="pocket">-updates</span> soon. Default unattended-upgrades already installs it.</div></div>';
  if(s==="C"){
    var edge=EDGE[code], id="howto-"+p+"-"+code;
    return '<div class="st">'+ico("cand")+'<div class="head">Candidate fix available <span class="ver">'+esc(v)+'</span></div>'+
      '<div class="sub">'+(edge?'Testing in the Ubuntu Pro Edge archive.':'Testing in <span class="pocket">-proposed</span>.')+' The released kernel is still vulnerable. A notice will follow on release.</div>'+
      '<button type="button" class="toggle" aria-expanded="false" aria-controls="'+id+'">Install the candidate fix from '+(edge?'Edge (Ubuntu Pro)':'-proposed')+'</button></div>';
  }
  if(s==="V") return '<div class="st">'+ico("vuln")+'<div class="head">Vulnerable</div><div class="sub">No fix available yet.</div></div>';
  if(s==="N") return '<div class="st">'+ico("na")+'<div class="head">Not affected</div></div>';
  if(s==="I") return '<div class="st">'+ico("ign")+'<div class="head muted">Ignored</div><div class="sub">'+esc(v.charAt(0).toUpperCase()+v.slice(1))+'</div></div>';
  return '<div class="st">'+ico("nir")+'<div class="head muted">Not in release</div></div>';
}
// Channel model (jig "Show channels"). A release with one status everywhere shows "All".
// Candidates are Fixed in Edge and Proposed (ESM releases have no public -proposed)
// and still Vulnerable in Updates and Security.
// Order of delivery: a fix reaches Edge/Proposed, then Security, then Updates.
var CHANNELS=["Edge","Proposed","Security","Updates"];
function chans(st,code){
  var s=st[0], v=st[1], t=st[2], e=EDGE[code];
  if(s==="P") return [["Edge","F",v,null,0,t],["Proposed","F",v,null,0,t],["Security","F",v,null,0,t],["Updates","V",null,'Fix reaching <span class="pocket">-updates</span> soon.']];
  if(s==="C") return e ? [["Edge","F",v,null,1,t],["Security","V"],["Updates","V"]]
                       : [["Edge","F",v,null,0,t],["Proposed","F",v,null,1,t],["Security","V"],["Updates","V"]];
  return [["All",s,v,null,0,s==="F"?t:null]];
}
function chCell(p,code,st,c){
  var s=c[1], v=c[2], sub=c[3], tog="";
  if(c[4]){
    var id="howto-"+p+"-"+code, edge=EDGE[code];
    tog='<button type="button" class="toggle" aria-expanded="false" aria-controls="'+id+'">Install the candidate fix from '+(edge?'Edge (Ubuntu Pro)':'-proposed')+'</button>';
  }
  if(s==="F") return '<div class="st">'+ico("fixed")+'<div class="head">Fixed <span class="ver">in '+esc(v)+'</span></div>'+tog+'</div>';
  if(s==="V") return '<div class="st">'+ico("vuln")+'<div class="head">Vulnerable</div>'+(sub?'<div class="sub">'+sub+'</div>':'')+'</div>';
  return cell(p,code,st);
}
function matchCh(st,cs,f){
  var s=st[0];
  if(s==="X" && !f.x) return false;
  if(s==="I" && !f.ign) return false;
  if(f.st==="C") return s==="C";
  if(f.st==="action") return cs==="V";
  if(f.st) return cs===f.st;
  return true;
}
function cols(){return 3+(JIG.channels?1:0)+(showTime()?1:0);}
function setHead(){
  var t=document.querySelector("table.status"), tm=showTime();
  t.classList.toggle("ch",!!JIG.channels);
  t.classList.toggle("tm",tm);
  t.querySelector("colgroup").innerHTML='<col class="c-pkg"><col class="c-rel">'+(JIG.channels?'<col class="c-ch">':'')+'<col class="c-st">'+(tm?'<col class="c-tm">':'');
  t.querySelector("thead").innerHTML='<tr><th class="pkg">Package</th><th>Ubuntu release</th>'+(JIG.channels?'<th>Channel</th>':'')+'<th>Status</th>'+(tm?'<th class="tm">Time fixed</th>':'')+'</tr>';
  $("f-ch").hidden=!JIG.channels;
  if(!JIG.channels) $("f-ch").value="";
  document.querySelectorAll(".cve-status .key use").forEach(function(u){
    if(u.getAttribute("href")==="#i-pocket") u.closest(".st").hidden=!!JIG.channels;
  });
}
function renderChannels(f){
  var active=f.q||f.rel||f.st||f.ch, html="", shownPkgs=0, matchPkgs=0;
  PKGS.forEach(function(pk,pi){
    if(f.q && pk.p.toLowerCase().indexOf(f.q)<0) return;
    var groups=[];
    pk.r.forEach(function(st,ri){
      var code=RELS[ri][1];
      if(f.rel && f.rel!==code) return;
      var cs=chans(st,code);
      if(f.ch){ cs=cs.filter(function(c){return c[0]===f.ch||c[0]==="All";}).map(function(c){var d=c.slice(); d[0]=f.ch; return d;}); }
      cs=cs.filter(function(c){return matchCh(st,c[1],f);});
      if(cs.length) groups.push([ri,st,cs]);
    });
    if(!groups.length) return;
    matchPkgs++;
    if(!state.expanded && !active && pi>0) return;
    shownPkgs++;
    groups.forEach(function(g,gi){
      var ri=g[0], st=g[1], cs=g[2], code=RELS[ri][1], hasTog=false;
      cs.forEach(function(c,ci){
        var cls=[];
        if(gi===0&&ci===0) cls.push("first");
        if(gi===groups.length-1&&ci===cs.length-1) cls.push("last");
        if(ci===0) cls.push("grp-first"); if(ci===cs.length-1) cls.push("grp-last");
        if(st[0]==="X"||st[0]==="I") cls.push("quiet");
        if(c[4]) hasTog=true;
        html+='<tr class="'+cls.join(" ")+'"><td class="pkg">'+(gi===0&&ci===0?esc(pk.p):'')+'</td>'+
          (ci===0?'<td class="rel" rowspan="'+cs.length+'">'+RELS[ri][0]+' <span class="code">'+code+'</span></td>':'')+
          '<td class="ch">'+c[0]+'</td><td class="stc">'+chCell(pk.p,code,st,c)+'</td>'+(showTime()?timeCell(c[5]):'')+'</tr>';
      });
      if(hasTog) html+='<tr class="howto-row" id="howto-'+pk.p+'-'+code+'" hidden><td class="pkg"></td><td class="howto-cell" colspan="'+(cols()-1)+'"><div class="howto-body">'+howto(pk.p,code,st[1])+'</div></td></tr>';
    });
  });
  $("rows").innerHTML=html || '<tr><td colspan="'+cols()+'" class="empty">No packages match these filters.</td></tr>';
  return [shownPkgs,matchPkgs,active];
}
function match(st,f){
  var s=st[0];
  if(s==="X" && !f.x) return false;
  if(s==="I" && !f.ign) return false;
  if(f.st==="action") return s==="C"||s==="V";
  if(f.st==="F") return s==="F"||s==="P";
  if(f.st) return s===f.st;
  return true;
}
function filters(){return {q:$("f-q").value.trim().toLowerCase(), rel:$("f-rel").value, st:$("f-st").value, ch:JIG.channels?$("f-ch").value:"", ign:$("f-ign").checked, x:$("f-x").checked};}
function render(){
  var f=filters();
  if(JIG.channels){ var r=renderChannels(f); finish(f,r[0],r[1],r[2]); return; }
  var active=f.q||f.rel||f.st, html="", shownPkgs=0, matchPkgs=0;
  PKGS.forEach(function(pk,pi){
    if(f.q && pk.p.toLowerCase().indexOf(f.q)<0) return;
    var rows=[];
    pk.r.forEach(function(st,ri){
      var code=RELS[ri][1];
      if(f.rel && f.rel!==code) return;
      if(match(st,f)) rows.push([ri,st]);
    });
    if(!rows.length) return;
    matchPkgs++;
    if(!state.expanded && !active && pi>0) return;
    shownPkgs++;
    rows.forEach(function(x,i){
      var ri=x[0], st=x[1], code=RELS[ri][1], cls=[];
      if(i===0) cls.push("first"); if(i===rows.length-1) cls.push("last");
      if(st[0]==="C") cls.push("candidate"); if(st[0]==="X"||st[0]==="I") cls.push("quiet");
      html+='<tr class="'+cls.join(" ")+'"><td class="pkg">'+(i===0?esc(pk.p):'')+'</td><td class="rel">'+RELS[ri][0]+' <span class="code">'+code+'</span></td><td class="stc">'+cell(pk.p,code,st)+'</td>'+(showTime()?timeCell(st[0]==="F"||st[0]==="P"||st[0]==="C"?st[2]:null,st[0]==="C"?(EDGE[code]?"Candidate in Edge":'Candidate in <span class="pocket">-proposed</span>'):""):'')+'</tr>';
      if(st[0]==="C") html+='<tr class="howto-row" id="howto-'+pk.p+'-'+code+'" hidden><td class="pkg"></td><td class="howto-cell" colspan="'+(cols()-1)+'"><div class="howto-body">'+howto(pk.p,code,st[1])+'</div></td></tr>';
    });
  });
  $("rows").innerHTML=html || '<tr><td colspan="'+cols()+'" class="empty">No packages match these filters.</td></tr>';
  finish(f,shownPkgs,matchPkgs,active);
}
function finish(f,shownPkgs,matchPkgs,active){
  var hiddenNote=[];
  if(!f.x) hiddenNote.push("not in release");
  if(!f.ign) hiddenNote.push("ignored");
  $("count").textContent="Showing "+shownPkgs+" of "+matchPkgs+" matching packages ("+PKGS.length+" in total)"+(hiddenNote.length?". Hiding "+hiddenNote.join(" and ")+" rows.":".");
  var more=$("more");
  if(active){ more.parentNode.hidden=true; }
  else { more.parentNode.hidden=false; more.textContent= state.expanded ? "Show linux only" : "Show all "+matchPkgs+" kernel packages ("+(matchPkgs-1)+" more)"; }
}
function summary(){
  var c={F:0,C:0,V:0,I:0,N:0};
  PKGS.forEach(function(pk){pk.r.forEach(function(st){var s=st[0]==="P"?"F":st[0]; if(s in c) c[s]++;});});
  var chip=function(icon,n,label,val){return '<button type="button" class="chip" data-st="'+val+'">'+ico(icon)+' '+n+' '+label+'</button>';};
  $("summary").innerHTML='<span class="sumlabel">Across '+PKGS.length+' kernel packages</span>'+
    chip("cand",c.C,"candidate fix available","C")+chip("vuln",c.V,"vulnerable","V")+chip("fixed",c.F,"fixed","F")+
    '<span class="chip static">'+ico("ign")+' '+c.I+' ignored</span>';
}
function bindSummary(){
  $("summary").addEventListener("click",function(e){
    var b=e.target.closest("button.chip"); if(!b) return;
    $("f-st").value=b.getAttribute("data-st"); render();
    document.getElementById("filters").scrollIntoView({behavior:"smooth",block:"start"});
  });
}
(function(){
  var sel=document.createElement("select"); sel.id="f-ch"; sel.setAttribute("aria-label","Channel"); sel.hidden=true;
  sel.innerHTML='<option value="">All channels</option>'+CHANNELS.map(function(c){return '<option value="'+c+'">'+c+'</option>';}).join("");
  $("f-rel").insertAdjacentElement("afterend",sel);
})();
RELS.forEach(function(r){var o=document.createElement("option");o.value=r[1];o.textContent=r[0]+" "+r[1];$("f-rel").appendChild(o);});
["f-q","f-rel","f-ch","f-st","f-ign","f-x"].forEach(function(id){$(id).addEventListener(id==="f-q"?"input":"change",render);});
$("more").addEventListener("click",function(){state.expanded=!state.expanded;render();});
$("rows").addEventListener("click",function(e){
  var b=e.target.closest("button.toggle"); if(!b) return;
  var open=b.getAttribute("aria-expanded")!=="true";
  b.setAttribute("aria-expanded",open);
  document.getElementById(b.getAttribute("aria-controls")).hidden=!open;
  b.closest("tr").classList.toggle("open",open);
});
(function(){
  var q=new URLSearchParams(location.search);
  if(q.has("q")) $("f-q").value=q.get("q");
  if(q.has("rel")) $("f-rel").value=q.get("rel");
  if(q.has("st")) $("f-st").value=q.get("st");
  if(q.has("ch")) $("f-ch").value=q.get("ch");
  if(q.get("ign")==="1") $("f-ign").checked=true;
  if(q.get("x")==="1") $("f-x").checked=true;
})();
setHead(); summary(); bindSummary(); render();
document.addEventListener("jig:change",function(e){
  JIG=e.detail; applyState(); setHead(); summary(); render();
});
if(location.search && location.hash==="#status"){
  requestAnimationFrame(function(){ var h=document.getElementById("status"); if(h) h.scrollIntoView(); });
}
})();
