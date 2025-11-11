import {pool} from '../helper/db.js'
import {Router} from 'express'
import {auth} from '../helper/auth.js'

const router = Router()

router.get('/', (req, res, next) => {
    pool.query('SELECT * FROM task', (err, result)=>{
        if (err) {
            return next(err)
        }

        res.status(200).json(result.rows || [])
    })
})

router.post('/create', auth, (req, res, next) => {
  const { task } = req.body

  if (!task) {
    return res.status(400).json({ error: 'Task is required' })
  }

  pool.query(
    'INSERT INTO task (description) VALUES ($1) RETURNING *',
    [task],
    (err, result) => {
      if (err) {
        return next(err)
      }

      res.status(201).json(result.rows[0])
    }
  )
})

router.delete('/delete/:id', auth, (req, res, next) => {
    const {id} = req.params
    console.log(`Deleting task with id: ${id}`)
    pool.query('delete from task where id = $1',
        [id], (err, result) => {
            if (err) {
                return next(err)
            }
            if (result.rowCount == 0) {
                return res.status(404).json({error:'Task not found'})
            }

            return res.status(200).json({id:id})
        }
    )
})

export default router