# Kubernetes

[`proxy-job.yaml`](proxy-job.yaml) stores the proxy URL in a Secret and runs a Job that prints the exit IP.

```sh
kubectl apply -f proxy-job.yaml
kubectl logs job/check-egress-ip
```

For your own Deployment, add the same `env` block (`HTTPS_PROXY` from the Secret plus `NO_PROXY`) to the
containers that call the allowlisted service. Only those workloads use the static IP; the rest of the cluster
keeps its normal egress.

Keep cluster-internal names in `NO_PROXY` (`.svc`, `.cluster.local`, your service names) so in-cluster calls
don't go through the proxy. Native database drivers ignore `HTTPS_PROXY`.
